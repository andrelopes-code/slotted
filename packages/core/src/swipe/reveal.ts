/**
 * The strip of actions a finger pulls out from an edge of a row.
 *
 * A row holds one strip per side, and each strip has one of these. The strip
 * stands over the edge of the row and is out of sight while closed. A finger
 * that goes the strip's way takes the row's content with it, and the actions
 * follow at their full size, as one piece with it.
 *
 * ── What moves, and what it costs ────────────────────────────────────────
 *
 * One `translate`, written on the parts themselves. Written on the row as an
 * inherited property, one pixel of a finger restyled every element of the row:
 * 6.7 milliseconds a frame against 0.5. A release is an animation of the same
 * property, which the browser plays off the main thread, and it starts before
 * the application hears of it: what the application draws in answer cannot
 * hold its first frame.
 *
 * ── The state is the binding's ───────────────────────────────────────────
 *
 * The engine asks through `request` and moves to what `sync` tells it. A
 * release moves at once to where it was let go for, asks one frame later, and
 * goes back when the answer is no.
 */

import { parseDuration } from '../dashboard-grid/flip';
import type { ChangeReason } from '../state';
import {
  claimSwipe,
  SWIPE_LOCK_DISTANCE,
  swallowNextClick,
  swipeAxis,
  swipeClaimed,
  swipeHeld,
  swipeSpeed,
} from './gesture';
import type { SwipeAxis, SwipeSample } from './gesture';
import { springEasing } from './spring';

/** How far the content of the row went, for the number of a numbered row, which is no element. */
export const SWIPE_X_PROPERTY = '--slotted-list-item-swipe-x';

/** What is left of the rule over the row, from 1 to 0. */
export const SWIPE_RULE_PROPERTY = '--slotted-list-item-swipe-rule';
/**
 * What the row leaves of the rule under it, which the next row draws. It is a
 * property of its own: the next row may be opening while this one closes.
 */
export const SWIPE_RULE_ABOVE_PROPERTY = '--slotted-list-item-swipe-rule-above';

/** The share of the row past which a release runs the outermost action. */
export const SWIPE_FULL_SHARE = 0.6;
/** Pixels past the strip a full swipe always asks for. */
export const SWIPE_FULL_DISTANCE = 48;
/** Pixels a millisecond over which the direction of the release decides. */
export const SWIPE_RELEASE_SPEED = 0.3;

/**
 * Degrees from the horizontal under which a move is the row's. A thumb draws
 * an arc, and at 38 degrees neither the row nor the page answered it. At 45
 * whatever is not the row's is the page's.
 */
const LOCK_ANGLE = 45;
/** Pixels an armed full swipe comes back by before it is disarmed. */
const FULL_SLACK = 12;
/** Pixels the content gives past the strip when there is nothing further. */
const RESISTANCE = 48;
/** Pixels from the left of the screen where a move to the right is the browser's way back. */
const BACK_EDGE = 24;
/** Pixels from its place at which a closing row answers a swipe to its other side. */
const NEARLY_CLOSED = 8;
/** The share of its duration at which the engine's own spring has landed. */
const SPRING_LANDED = 0.6;
/** The shares of the duration a removed row slides for, and closes its height in. */
const LEAVE_SHARE = 0.3;
const COLLAPSE_SHARE = 0.4;
/** Milliseconds a request waits for a frame that does not come, in a page out of sight. */
const FRAME_LIMIT = 80;

/** The curve of what is not thrown: the arming of an action and the height of a row. */
const EASING = 'cubic-bezier(0.2, 0, 0, 1)';
const ARM_DURATION = 220;

/** The strip that is out of each row, which the strip of the other side may take over. */
const owners = new WeakMap<HTMLElement, () => boolean>();

/** The edge of a row its swipe actions come from. */
export type SwipeSide = 'start' | 'end';

/** What `createSwipeReveal` needs: the row, its strip, and who answers a request. */
export interface SwipeRevealOptions {
  /** The row the strip is in. */
  row: HTMLElement;
  panel: HTMLElement;
  /** Whether the strip is out before the first gesture. */
  open: boolean;
  side: SwipeSide;
  /** Whether a swipe across the row runs the outermost action. Read on every move. */
  fullSwipe: () => boolean;
  /** Asks for the state. The binding answers through `sync`. */
  request: (open: boolean, reason: ChangeReason, source: Event) => void;
}

/** What `createSwipeReveal` returns: the state in, and the end of it. */
export interface SwipeRevealHandle {
  /** The state the binding holds now. */
  sync: (open: boolean) => void;
  destroy: () => void;
}

interface Press {
  readonly id: number;
  readonly target: EventTarget | null;
  /** Where the axis is decided from: where the finger landed, or changed its side. */
  x: number;
  y: number;
  samples: SwipeSample[];
  axis: SwipeAxis;
  /** Where the content would stand with the finger back where it landed. */
  base: number;
}

interface Action {
  readonly element: HTMLElement;
  /** Pixels from the inner end of the strip to the far side of the action. */
  readonly inner: number;
  /** Whether a release runs it. */
  armed: boolean;
  /** The move that takes it over the others when it is armed, and back. */
  cover: Animation | null;
}

interface Rule {
  readonly element: HTMLElement;
  readonly property: string;
}

/**
 * Moves the content of a row with a finger or a pen, shows the actions that stand
 * at one of its edges, and asks for the state when the gesture ends.
 */
export function createSwipeReveal(options: SwipeRevealOptions): SwipeRevealHandle {
  const { row, panel, side } = options;
  const doc = row.ownerDocument;
  const view = doc.defaultView;

  let open = false;
  /** Where the last release or change went, which the state may still answer. */
  let heading = false;
  let press: Press | null = null;
  let leaving = false;
  /** Set while a removed row's own click goes through. */
  let passing = false;

  /** Pixels the content stands from its place. */
  let at = 0;
  /** Pixels a millisecond toward open, at the last release. */
  let speed = 0;
  /** Pixels the content goes to open the strip, and to leave the row. */
  let size = 0;
  let room = 0;
  /** Which way the content goes to open the strip: to the left, or to the right. */
  let sign: 1 | -1 = -1;
  /** Where the row stood on the screen when it was measured. */
  let top = 0;
  let faces: HTMLElement[] = [];
  /** The row and the one after it, each with the property that fades its rule. */
  let ruled: Rule[] = [];
  let actions: Action[] = [];

  let moves: Animation[] = [];
  let closing: ReturnType<typeof setTimeout> | undefined;
  let releaseClick: (() => void) | null = null;
  let unwatch: (() => void) | null = null;

  function sync(next: boolean) {
    if (next === open) return;
    open = next;

    if (open) unwatch = watchPage();
    else {
      unwatch?.();
      unwatch = null;
      keepFocus();
    }
    if (press?.axis === 'horizontal' || leaving || heading === open) return;

    speed = 0;
    if (out() || (owners.get(row)?.() !== false && take())) settle(open);
  }

  function onDown(event: PointerEvent) {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
    if (!event.isPrimary || !answers(event.target)) return;

    press = {
      id: event.pointerId,
      target: event.target,
      x: event.clientX,
      y: event.clientY,
      samples: [{ time: event.timeStamp, x: event.clientX }],
      axis: 'pending',
      base: 0,
    };
  }

  /** A row that is disabled or on its way out has no swipe to start. */
  function answers(target: EventTarget | null): boolean {
    if (leaving || row.hasAttribute('data-disabled') || row.hasAttribute('data-loading'))
      return false;
    if ((view?.visualViewport?.scale ?? 1) > 1.01) return false;

    return target instanceof Element && target.closest('[data-ui="list-item"]') === row;
  }

  function onMove(event: PointerEvent) {
    if (press === null || event.pointerId !== press.id) return;

    if (press.axis === 'pending') {
      press.axis = swipeAxis(event.clientX - press.x, event.clientY - press.y, LOCK_ANGLE);
      if (press.axis === 'horizontal') press.axis = lock(press, event);
    }
    if (press.axis !== 'horizontal') return;

    const distance = press.base + (event.clientX - press.x) * sign;
    if (distance < 0 && !open && shared()) {
      rest();
      wait(press, event);
      return;
    }
    press.samples.push({ time: event.timeStamp, x: event.clientX });
    follow(distance);
  }

  /** The finger is on the way of the row's other strip, and may come back to this one. */
  function wait(current: Press, event: PointerEvent): SwipeAxis {
    current.axis = 'pending';
    current.x = event.clientX;
    current.y = event.clientY;
    current.samples = [{ time: event.timeStamp, x: event.clientX }];

    return 'pending';
  }

  function shared(): boolean {
    return row.querySelectorAll(':scope > [data-part="swipe"]').length > 1;
  }

  /**
   * A finger that drifts down in the middle of a swipe is a scroll to the
   * browser, or its pull to refresh, and either one takes the finger away. The
   * listener is on the row before the finger is: one added during a gesture is
   * not asked about it.
   */
  function onTouchMove(event: TouchEvent) {
    const touch = event.touches[0];
    if (press === null || touch === undefined || !event.cancelable) return;
    const dx = touch.clientX - press.x;
    const sideways = Math.abs(dx) > Math.abs(touch.clientY - press.y);
    const undecided = press.axis === 'pending' && sideways && !swipeHeld(press.target, row, dx);

    if (press.axis === 'horizontal' || undecided) event.preventDefault();
  }

  /** What the move is to this strip. Reads the layout it needs, once, before it writes. */
  function lock(current: Press, event: PointerEvent): SwipeAxis {
    const dx = event.clientX - current.x;
    sign = towardOpen();

    if (dx > 0 && current.x < BACK_EDGE) return 'vertical';
    if (swipeHeld(current.target, row, dx)) return 'vertical';
    if (!out()) {
      const away = Math.sign(dx) !== sign;
      if (away || owners.get(row)?.() === false)
        return shared() ? wait(current, event) : 'vertical';
      if (swipeClaimed(event) || !take()) return 'vertical';
    } else if (!open && Math.sign(dx) !== sign && seen() <= NEARLY_CLOSED) {
      return wait(current, event);
    }

    /* The end of the last way back would clear the strip under the finger. */
    clearTimeout(closing);
    halt();
    /* A strip caught on its way goes on from where it is seen. The finger is behind it by the
       pixels that decided the axis and no more, or a quick pull is over before it shows. */
    current.base = at - Math.sign(dx) * sign * SWIPE_LOCK_DISTANCE;
    claimSwipe(event);
    try {
      row.setPointerCapture(current.id);
    } catch {
      /* A pointer the platform has already released cannot be captured. */
    }
    releaseClick?.();
    releaseClick = swallowNextClick(doc);

    return 'horizontal';
  }

  /** Measures and takes the row for this strip. False when there is nothing to pull. */
  function take(): boolean {
    if (!measure()) return false;
    owners.set(row, giveWay);
    row.setAttribute('data-swipe', side);
    at = 0;

    return true;
  }

  /** Gives the row to its other strip, unless this one is open or still far out. */
  function giveWay(): boolean {
    if (open || leaving || press?.axis === 'horizontal' || seen() > NEARLY_CLOSED) return false;
    rest();

    return true;
  }

  function follow(distance: number) {
    const primary = options.fullSwipe() ? outermost() : null;
    const threshold = Math.max(room * SWIPE_FULL_SHARE, size + SWIPE_FULL_DISTANCE);
    const slack = primary?.armed === true ? FULL_SLACK : 0;

    arm(distance >= threshold - slack ? primary : null);
    at = whole(limit(distance, primary !== null));
    draw();
  }

  function limit(distance: number, full: boolean): number {
    if (distance <= size) return Math.max(0, distance);
    if (full) return Math.min(distance, room);

    return size + RESISTANCE * (1 - 1 / (1 + (distance - size) / RESISTANCE));
  }

  function onUp(event: PointerEvent) {
    const ended = finish(event);
    if (ended === null) return;

    if (ended.samples.at(-1)?.x !== event.clientX)
      ended.samples.push({ time: event.timeStamp, x: event.clientX });
    speed = swipeSpeed(ended.samples, event.timeStamp) * sign;

    const armed = actions.find((action) => action.armed);
    if (armed !== undefined) {
      run(armed);
      return;
    }

    let next = at > size / 2;
    if (Math.abs(speed) > SWIPE_RELEASE_SPEED) next = speed > 0;
    release(next, event);
  }

  /** The browser took the press. How far it went still says what it was for. */
  function onCancel(event: PointerEvent) {
    if (finish(event) === null) return;
    speed = 0;
    arm(null);
    release(at > size / 2, event);
  }

  function release(next: boolean, event: PointerEvent) {
    settle(next);
    if (next === open) return;

    afterFrame(() => {
      if (heading !== next || next === open) return;
      options.request(next, 'swipe', event);
      backIfRefused();
    });
  }

  /** The binding answers a request on its own schedule, and has done so by the next frame. */
  function backIfRefused() {
    afterFrame(() => {
      if (heading === open || leaving || press?.axis === 'horizontal') return;
      speed = 0;
      settle(open);
    });
  }

  /** Ends a press, and answers it when it was a swipe. */
  function finish(event: PointerEvent): Press | null {
    if (press === null || event.pointerId !== press.id) return null;
    const ended = press;
    press = null;

    return ended.axis === 'horizontal' ? ended : null;
  }

  function onSecondFinger(event: PointerEvent) {
    if (press === null || event.pointerId === press.id || event.pointerType === 'mouse') return;
    const swiping = press.axis === 'horizontal';
    press = null;
    if (!swiping) return;

    speed = 0;
    arm(null);
    settle(open);
  }

  /** A full swipe is a press on the action it ends on. */
  function run(action: Action) {
    if (action.element.hasAttribute('data-removes')) {
      leave(action);
      return;
    }
    settle(false);
    afterFrame(() => {
      action.element.click();
      backIfRefused();
    });
  }

  /** From where the content is to open or closed, at the speed it was let go. */
  function settle(next: boolean) {
    heading = next;
    const landed = glide(next ? size : 0, next);
    clearTimeout(closing);
    if (!next) closing = setTimeout(rest, landed);
  }

  /** Plays the way to a distance, and answers how long it takes to land. */
  function glide(target: number, overshoot: boolean): number {
    halt();
    const time = duration();
    const from = [faceAt(), ...actions.map(actionAt)];
    const rule = ruleAt();
    const pace = Math.abs(target - at) < 1 ? 0 : (speed * time) / (target - at);
    const own = view?.getComputedStyle(panel).getPropertyValue('--_swipe-easing').trim() ?? '';
    const spring = own === '' || own === 'spring';
    const easing = spring ? springEasing({ speed: pace, overshoot }) : own;

    at = target;
    draw();
    if (time < 2 || typeof row.animate !== 'function') return time;

    const timing = { duration: time, easing: playable(easing) };
    const way = (start: string, end: string) => [{ translate: start }, { translate: end }];
    const face = way(from[0]!, faceAt());
    moves = [
      ...faces.map((element) => element.animate(face, timing)),
      ...actions.map((action, index) =>
        action.element.animate(way(from[index + 1]!, actionAt(action)), timing),
      ),
    ];
    if (numbered()) moves.push(row.animate(face, { ...timing, pseudoElement: '::before' }));
    moves.push(...ruled.map((each) => fade(each, rule, ruleAt(), timing)));

    return spring ? time * SPRING_LANDED : time;
  }

  /** Stops what is playing where it is seen. */
  function halt() {
    if (moves.length === 0) return;
    at = seen();
    moves.splice(0).forEach((move) => move.cancel());
    draw();
  }

  function faceAt(): string {
    return `${String(at * sign)}px`;
  }

  /** An action keeps its distance from the content, whether the strip is on its way or past open. */
  function actionAt(action: Action): string {
    const covering = action.armed && action.cover === null ? action.inner : 0;

    return `${String((at - size + covering) * sign)}px`;
  }

  /** The rules go as the strip comes, and are gone when it is whole. */
  function ruleAt(): string {
    return size === 0 ? '0' : String(Math.max(0, Math.round((1 - at / size) * 100) / 100));
  }

  function draw() {
    for (const element of faces) element.style.translate = faceAt();
    for (const { element, property } of ruled) element.style.setProperty(property, ruleAt());
    for (const action of actions) action.element.style.translate = actionAt(action);
    if (numbered()) row.style.setProperty(SWIPE_X_PROPERTY, faceAt());
  }

  /** Out of the row, then out of the list, then to the handler that takes it out of the data. */
  function leave(action: Action) {
    leaving = true;
    clearTimeout(closing);
    arm(action);
    glide(room, false);

    const time = duration();
    setTimeout(() => {
      const reopen = close(time * COLLAPSE_SHARE);
      setTimeout(() => {
        passing = true;
        action.element.click();
        passing = false;
        comeBackIfKept(reopen);
      }, time * COLLAPSE_SHARE);
    }, time * LEAVE_SHARE);
  }

  /** Closes the height of the row and the gap it leaves, so what is under it never jumps. */
  function close(time: number): () => void {
    if (time < 2 || typeof row.animate !== 'function' || view === null) return () => undefined;
    const { borderBlockEndWidth, borderBlockStartWidth } = view.getComputedStyle(row);
    const list = row.parentElement;
    const gap = list === null ? 0 : Number.parseFloat(view.getComputedStyle(list).rowGap) || 0;
    const timing = { duration: time, easing: EASING, fill: 'forwards' as const };

    /* The row under it takes its rule back, unless it is about to be the first. */
    const under = row.previousElementSibling === null ? [] : ruled.slice(1);
    const closings = [
      ...under.map((each) => fade(each, ruleAt(), '1', timing)),
      panel.animate([{ opacity: 1 }, { opacity: 0 }], timing),
      row.animate(
        [
          {
            blockSize: `${String(row.offsetHeight)}px`,
            borderBlockEndWidth,
            borderBlockStartWidth,
            marginBlockEnd: '0px',
          },
          {
            blockSize: '0px',
            borderBlockEndWidth: '0px',
            borderBlockStartWidth: '0px',
            marginBlockEnd: `${String(-gap)}px`,
          },
        ],
        timing,
      ),
    ];

    return () => closings.forEach((each) => each.cancel());
  }

  function fade(rule: Rule, from: string, to: string, timing: KeyframeAnimationOptions) {
    return rule.element.animate([{ [rule.property]: from }, { [rule.property]: to }], timing);
  }

  /** The application may keep the row it was asked to remove, and it is not left without a height. */
  function comeBackIfKept(undo: () => void) {
    view?.requestAnimationFrame(() => {
      view.requestAnimationFrame(() => {
        leaving = false;
        undo();
        if (!row.isConnected) {
          rest();
          return;
        }
        speed = 0;
        settle(open);
      });
    });
  }

  function onClickCapture(event: MouseEvent) {
    if (!(event.target instanceof Element)) return;
    const pressed = event.target.closest<HTMLElement>('[data-part="swipe-action"]');

    if (pressed !== null && panel.contains(pressed)) {
      if (passing || !pressed.hasAttribute('data-removes')) return;
      swallow(event);
      const action = actions.find(({ element }) => element === pressed);
      if (leaving || action === undefined) return;
      speed = 0;
      leave(action);
      return;
    }
    /* A press on the content of an open row closes it, and does nothing else. A key and a
       script press the content itself. */
    if (!open || event.detail === 0) return;
    swallow(event);
    options.request(false, 'outsidePress', event);
  }

  function onAction(event: MouseEvent) {
    if (!open || !(event.target instanceof Element)) return;
    if (event.target.closest('[data-part="swipe-action"]') !== null)
      options.request(false, 'select', event);
  }

  /** What closes an open strip from outside of the row. */
  function watchPage(): () => void {
    const onPress = (event: Event) => {
      if (event.target instanceof Node && !row.contains(event.target))
        options.request(false, 'outsidePress', event);
    };
    /* The bar of a phone's browser changes the height of the window under an open row, and a
       page comes to rest a pixel or two after the finger. Neither moved the row away. */
    const width = view?.innerWidth;
    const onScroll = (event: Event) => {
      if (!(event.target instanceof Node) || !event.target.contains(row)) return;
      if (Math.abs(row.getBoundingClientRect().top - top) > SWIPE_LOCK_DISTANCE)
        options.request(false, 'scroll', event);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented)
        options.request(false, 'escape', event);
    };
    const onResize = (event: Event) => {
      if (view?.innerWidth !== width) options.request(false, 'resize', event);
    };

    doc.addEventListener('pointerdown', onPress, true);
    doc.addEventListener('scroll', onScroll, { capture: true, passive: true });
    doc.addEventListener('keydown', onKey);
    view?.addEventListener('resize', onResize);

    return () => {
      doc.removeEventListener('pointerdown', onPress, true);
      doc.removeEventListener('scroll', onScroll, { capture: true });
      doc.removeEventListener('keydown', onKey);
      view?.removeEventListener('resize', onResize);
    };
  }

  /** A strip that closes is inert, and focus inside it would fall to the page. */
  function keepFocus() {
    if (!panel.contains(doc.activeElement)) return;
    row
      .querySelector<HTMLElement>(':scope > [data-part="content"]')
      ?.focus({ preventScroll: true });
  }

  /** Reads the row and the place of each action, before anything is written. */
  function measure(): boolean {
    const elements = [...panel.querySelectorAll<HTMLElement>('[data-part="swipe-action"]')];
    const gap = Number.parseFloat(view?.getComputedStyle(panel).columnGap ?? '') || 0;
    sign = towardOpen();
    room = row.clientWidth;
    top = row.getBoundingClientRect().top;

    const edges = elements.map((element) => {
      const near = panel.offsetLeft + element.offsetLeft;
      const far = near + element.offsetWidth;

      return { element, reach: sign === -1 ? room - near : far };
    });
    const reach = Math.max(0, ...edges.map((edge) => edge.reach));

    size = reach === 0 ? 0 : reach + gap;
    const after = row.nextElementSibling;
    ruled = [{ element: row, property: SWIPE_RULE_PROPERTY }];
    if (after instanceof HTMLElement)
      ruled.push({ element: after, property: SWIPE_RULE_ABOVE_PROPERTY });
    faces = [...row.children].filter(
      (child): child is HTMLElement =>
        'style' in child && child.getAttribute('data-part') !== 'swipe',
    );
    actions = edges.map(({ element, reach: far }) => ({
      element,
      inner: reach - far,
      armed: false,
      cover: null,
    }));

    return actions.length > 0;
  }

  /** On whole pixels of the screen: between two of them the words are drawn blurred. */
  function whole(distance: number): number {
    const density = view?.devicePixelRatio ?? 1;

    return Math.round(distance * density) / density;
  }

  /** One action at a time, over the others: it goes to the inner end of the strip. */
  function arm(action: Action | null) {
    for (const each of actions) {
      const armed = each === action;
      if (armed === each.armed) continue;

      each.armed = armed;
      each.element.toggleAttribute('data-armed', armed);
      if (each.cover === null) each.cover = cover(each);
      else each.cover.reverse();
    }
    panel.toggleAttribute('data-armed', action !== null);
  }

  function cover({ element, inner }: Action): Animation | null {
    if (inner === 0 || duration() < 2 || typeof element.animate !== 'function') return null;

    return element.animate([{ translate: '0px' }, { translate: `${String(inner * sign)}px` }], {
      composite: 'add',
      duration: ARM_DURATION,
      easing: EASING,
      fill: 'forwards',
    });
  }

  /** Where the content is drawn now, which on its way is not where it goes. */
  function seen(): number {
    const face = faces[0];
    if (moves.length === 0 || face === undefined || view === null) return at;
    const pixels = Number.parseFloat(view.getComputedStyle(face).translate);

    return Number.isFinite(pixels) ? Math.max(0, pixels * sign) : 0;
  }

  /** Closed, the row carries nothing of the swipe. */
  function rest() {
    clearTimeout(closing);
    moves.splice(0).forEach((move) => move.cancel());
    for (const { cover: covering, element } of actions) {
      covering?.cancel();
      element.removeAttribute('data-armed');
    }
    for (const element of [...faces, ...actions.map((action) => action.element)])
      element.style.removeProperty('translate');
    for (const { element, property } of ruled) element.style.removeProperty(property);
    row.style.removeProperty(SWIPE_X_PROPERTY);
    row.removeAttribute('data-swipe');
    panel.removeAttribute('data-armed');
    at = 0;
    heading = false;
    owners.delete(row);
  }

  function out(): boolean {
    return owners.get(row) === giveWay;
  }

  /** The action a full swipe runs, unless it is disabled. */
  function outermost(): Action | null {
    const action = side === 'end' ? actions.at(-1) : actions[0];

    return action === undefined || action.element.matches(':disabled') ? null : action;
  }

  function towardOpen(): 1 | -1 {
    const rtl = view?.getComputedStyle(row).direction === 'rtl';

    return (side === 'end') === rtl ? 1 : -1;
  }

  function numbered(): boolean {
    return row.getAttribute('data-marker') === 'number';
  }

  function duration(): number {
    return parseDuration(view?.getComputedStyle(panel).getPropertyValue('--_swipe-duration') ?? '');
  }

  /** A browser with no `linear()` refuses the whole animation over its easing. */
  function playable(easing: string): string {
    const supported = view?.CSS?.supports?.('transition-timing-function', easing) !== false;

    return supported ? easing : EASING;
  }

  /** After the next frame is drawn, so what follows cannot hold it back. */
  function afterFrame(then: () => void) {
    let done = false;
    const once = () => {
      if (done) return;
      done = true;
      then();
    };
    view?.requestAnimationFrame(() => setTimeout(once));
    setTimeout(once, FRAME_LIMIT);
  }

  function destroy() {
    unwatch?.();
    clearTimeout(closing);
    releaseClick?.();
    row.removeEventListener('pointerdown', onDown);
    row.removeEventListener('pointermove', onMove);
    row.removeEventListener('pointerup', onUp);
    row.removeEventListener('pointercancel', onCancel);
    row.removeEventListener('touchmove', onTouchMove);
    row.removeEventListener('click', onClickCapture, true);
    panel.removeEventListener('click', onAction);
    doc.removeEventListener('pointerdown', onSecondFinger, true);
    if (out() && !leaving) rest();
  }

  row.addEventListener('pointerdown', onDown, { passive: true });
  row.addEventListener('pointermove', onMove, { passive: true });
  row.addEventListener('pointerup', onUp, { passive: true });
  row.addEventListener('pointercancel', onCancel, { passive: true });
  row.addEventListener('touchmove', onTouchMove, { passive: false });
  row.addEventListener('click', onClickCapture, true);
  panel.addEventListener('click', onAction);
  doc.addEventListener('pointerdown', onSecondFinger, { capture: true, passive: true });

  if (options.open && take()) {
    open = true;
    heading = true;
    unwatch = watchPage();
    at = size;
    draw();
  }

  return { sync, destroy };
}

function swallow(event: Event) {
  event.preventDefault();
  event.stopImmediatePropagation();
}
