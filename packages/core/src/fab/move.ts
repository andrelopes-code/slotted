/**
 * A floating button the reader puts where it is not in their way. A drag takes
 * it along, and let go it goes on, at the speed it had, to the nearest of six
 * places: the two sides, at the top, half-way and at the bottom. The place is
 * the family's `placement`, so it is one word to keep and no coordinate to
 * correct when the phone turns. Held, it stays between those places: it goes
 * neither off the screen nor behind a header, where no finger would reach it.
 *
 * The way to a place is played from where the button is drawn, whoever moved
 * it: a drag, an arrow key, or the application.
 */

import { parseDuration } from '../dashboard-grid/flip';
import { holdTouch, swallowNextClick, swipeSpeed } from '../swipe/gesture';
import { springEasing } from '../swipe/spring';

export type FabBlock = 'top' | 'center' | 'bottom';
export type FabInline = 'start' | 'center' | 'end';
export type FabPlacement = `${FabBlock}-${FabInline}`;

export interface FabMoveOptions {
  root: HTMLElement;
  /** What moves: everything that stands on the root's line. */
  stack: HTMLElement;
  /** Asks for another place. The root's `data-placement` says whether it was given. */
  onMove: (placement: FabPlacement, reason: 'pointer' | 'keyboard', source: Event) => void;
  /** The button came to rest after a drag. */
  onLand?: (() => void) | undefined;
}

export interface FabMoveHandle {
  destroy: () => void;
}

interface Point {
  readonly x: number;
  readonly y: number;
}

interface Sample extends Point {
  readonly time: number;
}

/** How far a finger goes before it takes the button along, in pixels: from there no phone makes a click of it. */
const TAKE_DISTANCE = 8;
/** What is left of that distance at each move after it, so the button catches the finger up without a leap. */
const CATCH_UP = 0.5;
/** How long the speed of a release goes on for, in milliseconds, to say which place it was meant for. */
const PROJECTION = 180;
const STILL: Point = { x: 0, y: 0 };
const BLOCKS: readonly FabBlock[] = ['top', 'center', 'bottom'];
const ARROWS: Record<string, Point> = {
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
};

/** Lets the reader drag a floating button, or press an arrow key on it, to another place. */
export function createFabMove({ root, stack, onMove, onLand }: FabMoveOptions): FabMoveHandle {
  const doc = root.ownerDocument;
  const view = doc.defaultView ?? window;
  let pressed: { id: number; from: Point; samples: Sample[] } | null = null;
  let dragging = false;
  /** Where the button was drawn as the finger took it, how far it may go, and where the finger wants it. */
  let origin = STILL;
  let least = STILL;
  let most = STILL;
  let aim = STILL;
  let behind = STILL;
  /** How far from its place the button is drawn, in pixels. */
  let offset = STILL;
  let speed = STILL;
  let glide: Animation | undefined;

  const places = new MutationObserver((records) => {
    const old = records.find((record) => record.attributeName === 'data-placement')?.oldValue;
    if (old !== null && old !== undefined && old !== placement()) travel(old);
  });
  places.observe(root, { attributeFilter: ['data-placement'], attributeOldValue: true });
  stack.addEventListener('pointerdown', press);
  stack.addEventListener('keydown', step);
  stack.addEventListener('touchmove', hold, { passive: false });
  /* A link is dragged by the platform, and an image in it too. */
  stack.addEventListener('dragstart', refuse);

  function placement() {
    return root.getAttribute('data-placement') ?? 'bottom-end';
  }

  function press(event: PointerEvent) {
    const button = (event.target as Element).closest('[data-part="button"]');
    if (button === null || event.button !== 0 || root.hasAttribute('data-open')) return;

    /* On its way to a place, it stops under the finger that catches it. */
    if (glide?.playState === 'running') glide.pause();
    pressed = { id: event.pointerId, from: { x: event.clientX, y: event.clientY }, samples: [] };
    speed = STILL;
    doc.addEventListener('pointermove', follow);
    doc.addEventListener('pointerup', release);
    doc.addEventListener('pointercancel', cancel);
    doc.addEventListener('keydown', escape, true);
  }

  function follow(event: PointerEvent) {
    if (pressed === null || event.pointerId !== pressed.id) return;

    const x = event.clientX - pressed.from.x;
    const y = event.clientY - pressed.from.y;
    if (!dragging && Math.hypot(x, y) < TAKE_DISTANCE) return;

    if (!dragging) {
      take(event);
      behind = { x, y };
    }
    pressed.samples.push({ time: event.timeStamp, x: event.clientX, y: event.clientY });
    aim = {
      x: Math.max(least.x, Math.min(most.x, origin.x + x)),
      y: Math.max(least.y, Math.min(most.y, origin.y + y)),
    };
    behind = { x: behind.x * CATCH_UP, y: behind.y * CATCH_UP };
    at({ x: aim.x - behind.x, y: aim.y - behind.y });
  }

  /** Left to the browser, a throw is also a fling to it, and the next tap is spent on stopping that. */
  function hold(event: TouchEvent) {
    if (dragging) holdTouch(event);
  }

  function take(event: PointerEvent) {
    const drawn = stack.getBoundingClientRect();
    dragging = true;
    stack.setPointerCapture?.(event.pointerId);
    root.setAttribute('data-dragging', '');
    glide?.cancel();
    rest();

    const old = placement();
    const home = boxAt(old);
    const ends = [boxAt('top-start'), boxAt('bottom-end')];
    const across = ends.map((box) => box.left - home.left);
    const down = ends.map((box) => box.top - home.top);
    root.setAttribute('data-placement', old);
    places.takeRecords();
    origin = { x: drawn.left - home.left, y: drawn.top - home.top };
    least = { x: Math.min(...across), y: Math.min(...down) };
    most = { x: Math.max(...across), y: Math.max(...down) };
  }

  /** Where the button stands at a place. The caller gives the root its own place back. */
  function boxAt(place: string) {
    root.setAttribute('data-placement', place);

    return stack.getBoundingClientRect();
  }

  function release(event: PointerEvent) {
    if (pressed === null || event.pointerId !== pressed.id) return;

    const samples = pressed.samples;
    const moved = dragging;
    letGo();
    if (!moved) return;

    /* The press that drags is not also the press that runs the button. */
    swallowNextClick(doc);
    speed = speedOf(samples, event.timeStamp);
    const next = nearest();
    if (next !== placement()) onMove(next, 'pointer', event);
    view.requestAnimationFrame(settle);
    onLand?.();
  }

  function cancel() {
    const moved = dragging;
    letGo();
    if (moved) settle();
  }

  function escape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !dragging) return;

    event.stopPropagation();
    cancel();
  }

  function letGo() {
    pressed = null;
    dragging = false;
    root.removeAttribute('data-dragging');
    if (glide?.playState === 'paused') glide.play();
    doc.removeEventListener('pointermove', follow);
    doc.removeEventListener('pointerup', release);
    doc.removeEventListener('pointercancel', cancel);
    doc.removeEventListener('keydown', escape, true);
  }

  function step(event: KeyboardEvent) {
    const way = ARROWS[event.key];
    const button = (event.target as Element).closest('[data-part="button"]');
    if (way === undefined || button === null || event.defaultPrevented) return;
    if (way.y !== 0 && button.hasAttribute('aria-haspopup')) return;

    event.preventDefault();
    const next = neighbor(placement(), way, isRtl());
    if (next !== placement()) onMove(next, 'keyboard', event);
  }

  /** The property itself, and not one of the family's own: an inherited one styles all the button holds again at each move. */
  function at(next: Point) {
    offset = next;
    stack.style.translate = `${next.x}px ${next.y}px`;
  }

  function rest() {
    offset = STILL;
    stack.style.translate = '';
  }

  /** The place the button would come to rest nearest to, going on at the speed it has. */
  function nearest(): FabPlacement {
    const share = (aim.y + speed.y * PROJECTION - least.y) / Math.max(1, most.y - least.y);
    const block = BLOCKS[Math.max(0, Math.min(2, Math.round(share * 2)))]!;
    const left = aim.x + speed.x * PROJECTION < (least.x + most.x) / 2;

    return `${block}-${left === isRtl() ? 'end' : 'start'}`;
  }

  /** The root already stands at its new place: the button is drawn where it was, and goes there. */
  function travel(old: string) {
    const next = placement();
    /* What the place adds under a header is there at once: two movements to one point would sway. */
    stack.style.transition = 'none';
    root.setAttribute('data-placement', old);
    const from = stack.getBoundingClientRect();
    root.setAttribute('data-placement', next);
    places.takeRecords();
    glide?.cancel();
    rest();
    const to = stack.getBoundingClientRect();
    stack.style.transition = '';
    play({ x: from.left - to.left, y: from.top - to.top });
  }

  /** The place was not given, or it is the one the button had. */
  function settle() {
    const from = offset;
    if (from.x === 0 && from.y === 0) return;

    rest();
    play(from);
  }

  function play(from: Point) {
    const style = view.getComputedStyle(stack);
    const duration = parseDuration(style.getPropertyValue('--_move-duration'));
    glide?.cancel();
    if (duration < 2 || typeof stack.animate !== 'function') return;

    const distance = Math.hypot(from.x, from.y);
    /* The share of the speed that goes the way of the place: the rest of it is spent. */
    const toward = distance === 0 ? 0 : -(speed.x * from.x + speed.y * from.y) / distance;
    const easing = springEasing({
      overshoot: true,
      speed: distance === 0 ? 0 : (toward * duration) / distance,
    });
    const playable = view.CSS?.supports?.('transition-timing-function', easing) !== false;
    speed = STILL;
    glide = stack.animate([{ translate: `${from.x}px ${from.y}px` }, { translate: '0px 0px' }], {
      duration,
      easing: playable ? easing : 'ease-out',
    });
  }

  function isRtl() {
    return view.getComputedStyle(root).direction === 'rtl';
  }

  return {
    destroy: () => {
      letGo();
      rest();
      glide?.cancel();
      places.disconnect();
      stack.removeEventListener('pointerdown', press);
      stack.removeEventListener('keydown', step);
      stack.removeEventListener('touchmove', hold);
      stack.removeEventListener('dragstart', refuse);
    },
  };
}

/** The place one step away in a direction of the screen, or the same one at an edge. */
export function neighbor(from: string, way: Point, rtl: boolean): FabPlacement {
  const [block, inline] = from.split('-') as [FabBlock, FabInline];
  if (way.x !== 0) return `${block}-${way.x > 0 === rtl ? 'start' : 'end'}`;

  const index = Math.max(0, Math.min(2, BLOCKS.indexOf(block) + way.y));

  return `${BLOCKS[index]!}-${inline}`;
}

function speedOf(samples: readonly Sample[], now: number): Point {
  return {
    x: swipeSpeed(samples, now),
    y: swipeSpeed(
      samples.map(({ time, y }) => ({ time, x: y })),
      now,
    ),
  };
}

function refuse(event: Event) {
  event.preventDefault();
  event.stopPropagation();
}
