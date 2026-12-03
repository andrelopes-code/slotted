import { parseDuration } from '../dashboard-grid/flip';

/**
 * A horizontal swipe on the content of a tabs family selects the tab beside
 * the selected one.
 *
 * The tabs stay the control; the swipe is a shortcut on a touch screen, and it
 * gives way to everything else a finger does on the same content. Only a touch
 * or a pen starts one: a trackpad's horizontal swipe is the browser's history.
 * A second finger cancels it, and a zoomed page pans instead. The gesture
 * decides its axis once, after `TABS_SWIPE_LOCK_DISTANCE` pixels, and takes the
 * pointer only under `TABS_SWIPE_LOCK_ANGLE` degrees from the horizontal; the
 * surface's `touch-action: pan-y pinch-zoom` leaves every other move to the
 * page's scroll. A start within `--slotted-tabs-swipe-edge` of either side of
 * the viewport belongs to the system's back gesture, and a start inside a
 * field, a carousel, a slider, `[data-tabs-swipe="off"]` or a horizontal
 * scroller that can still scroll toward the move belongs to that content.
 *
 * A surface listens on its own element with native listeners, so a layer
 * portaled out of a panel never starts a swipe. A move writes transforms on the
 * surface and on the list's marker and nothing else: no framework renders
 * until the release, and the surface reads its layout once, when the axis is
 * decided. Under `prefers-reduced-motion: reduce` nothing moves, and a release
 * past the threshold changes the selection all the same.
 */

/** Pixels a pointer moves before the gesture decides its axis. */
export const TABS_SWIPE_LOCK_DISTANCE = 10;
/** Degrees from the horizontal axis under which a move is a swipe. */
export const TABS_SWIPE_LOCK_ANGLE = 30;
/** The share of the surface's width past which a release selects. */
export const TABS_SWIPE_COMMIT_SHARE = 0.25;
/** Pixels a millisecond a shorter release must still move to select. */
export const TABS_SWIPE_COMMIT_SPEED = 0.3;
/** Pixels a fast release must have travelled. */
export const TABS_SWIPE_COMMIT_DISTANCE = 30;
/** The attribute every surface carries; the stylesheet gives it its `touch-action`. */
export const TABS_SWIPE_SURFACE_ATTRIBUTE = 'data-swipe-surface';

/** Milliseconds of moves the release speed is measured over. */
const SPEED_WINDOW = 100;
/** How much of the finger's travel a surface follows past the first or the last tab. */
const RESISTANCE = 1 / 3;
/** The share of the width that pull never passes. */
const RESISTANCE_LIMIT = 0.15;
const DEFAULT_EDGE = 24;
const DEFAULT_DURATION = 240;
const DEFAULT_EASING = 'cubic-bezier(0.2, 0, 0, 1)';
/** Content that owns a horizontal move made on it. */
const HELD_SELECTOR = [
  'input',
  'textarea',
  'select',
  '[contenteditable]:not([contenteditable="false"])',
  '[data-ui="carousel"]',
  '[data-ui="slider"]',
  '[data-tabs-swipe="off"]',
].join(', ');

/** Which way a move goes once it has travelled far enough to say. */
export type TabsSwipeAxis = 'pending' | 'horizontal' | 'vertical';

/** What a region surface is: a panel leaves the screen on a selection, a region stays. */
export type TabsSwipeSurfaceKind = 'panel' | 'region';

export interface TabsSwipeSample {
  /** The event's time stamp, in milliseconds. */
  readonly time: number;
  /** The pointer's horizontal position, in pixels. */
  readonly x: number;
}

export interface TabsSwipeOptions {
  /** The tabs, in the order the DOM holds them. Read when a gesture decides its axis. */
  tabs: () => readonly HTMLElement[];
  /** The selected value. The swipe moves from it, never from a panel still rendering. */
  value: () => string | undefined;
  /** The list's marker, which moves toward the target tab with the finger. */
  marker: () => HTMLElement | null;
  /** Asks for the selection with the reason `swipe`; false when the request was cancelled. */
  select: (value: string, event: PointerEvent) => boolean;
}

export interface TabsSwipeHandle {
  /** Makes an element a swipe surface, and returns what makes it one no longer. */
  attach: (surface: HTMLElement, kind?: TabsSwipeSurfaceKind) => () => void;
  /** A panel came on screen for this value; after a swipe, it enters from the side the swipe left. */
  show: (surface: HTMLElement, value: string) => void;
  destroy: () => void;
}

interface MarkerPlan {
  readonly element: HTMLElement;
  /** Pixels between the marker's start and the target's, at full progress. */
  readonly shift: number;
  /** The target's length over the marker's. */
  readonly ratio: number;
}

interface Gesture {
  readonly surface: Surface;
  readonly pointerId: number;
  readonly target: EventTarget | null;
  readonly startX: number;
  readonly startY: number;
  readonly samples: TabsSwipeSample[];
  axis: TabsSwipeAxis;
  width: number;
  motion: boolean;
  duration: number;
  easing: string;
  /** The tab a move to the left selects, and the one a move to the right selects. */
  toLeft: HTMLElement | null;
  toRight: HTMLElement | null;
  markers: { left: MarkerPlan | null; right: MarkerPlan | null };
  offset: number;
}

interface Surface {
  readonly element: HTMLElement;
  readonly kind: TabsSwipeSurfaceKind;
  animation: Animation | null;
}

interface Entrance {
  readonly value: string;
  readonly from: number;
  readonly duration: number;
  readonly easing: string;
}

export function createTabsSwipe(options: TabsSwipeOptions): TabsSwipeHandle {
  const surfaces = new Map<HTMLElement, () => void>();
  const down = new Set<number>();
  let gesture: Gesture | null = null;
  let entrance: Entrance | null = null;
  let releaseClick: (() => void) | null = null;
  let expiry: ReturnType<typeof setTimeout> | null = null;
  let documents: Document[] = [];

  function attach(element: HTMLElement, kind: TabsSwipeSurfaceKind = 'panel') {
    surfaces.get(element)?.();
    const surface: Surface = { element, kind, animation: null };
    const doc = element.ownerDocument;
    listenTo(doc);

    const onDown = (event: PointerEvent) => start(surface, event);
    const onMove = (event: PointerEvent) => move(surface, event);
    const onUp = (event: PointerEvent) => release(surface, event);
    const onCancel = (event: PointerEvent) => {
      if (gesture?.surface === surface && event.pointerId === gesture.pointerId) cancel();
    };
    const onLost = (event: PointerEvent) => {
      /* A capture the surface took from the pressed element is lost there first. */
      if (event.target === element) onCancel(event);
    };

    element.setAttribute(TABS_SWIPE_SURFACE_ATTRIBUTE, '');
    element.addEventListener('pointerdown', onDown, { passive: true });
    element.addEventListener('pointermove', onMove, { passive: true });
    element.addEventListener('pointerup', onUp, { passive: true });
    element.addEventListener('pointercancel', onCancel, { passive: true });
    element.addEventListener('lostpointercapture', onLost, { passive: true });

    const detach = () => {
      if (gesture?.surface === surface) cancel();
      surface.animation?.cancel();
      element.style.removeProperty('translate');
      element.removeAttribute(TABS_SWIPE_SURFACE_ATTRIBUTE);
      element.removeEventListener('pointerdown', onDown);
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerup', onUp);
      element.removeEventListener('pointercancel', onCancel);
      element.removeEventListener('lostpointercapture', onLost);
      if (surfaces.get(element) === detach) surfaces.delete(element);
    };
    surfaces.set(element, detach);

    return detach;
  }

  /**
   * The document counts the fingers, because a second one can land outside
   * every surface, and it hears that the page was hidden.
   */
  function listenTo(doc: Document) {
    if (documents.includes(doc)) return;
    documents = [...documents, doc];
    doc.addEventListener('pointerdown', onAnyDown, { capture: true, passive: true });
    doc.addEventListener('pointerup', onAnyUp, { capture: true, passive: true });
    doc.addEventListener('pointercancel', onAnyUp, { capture: true, passive: true });
    doc.addEventListener('visibilitychange', cancel);
    doc.defaultView?.addEventListener('resize', cancel);
  }

  function onAnyDown(event: PointerEvent) {
    if (event.pointerType === 'mouse') return;
    /* The first finger of a new touch starts the count again, whatever was lost. */
    if (event.isPrimary) down.clear();
    down.add(event.pointerId);
    if (gesture !== null && event.pointerId !== gesture.pointerId) cancel();
  }

  function onAnyUp(event: PointerEvent) {
    down.delete(event.pointerId);
  }

  function start(surface: Surface, event: PointerEvent) {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
    if (gesture !== null || down.size > 1) return;
    if ((surface.element.ownerDocument.defaultView?.visualViewport?.scale ?? 1) > 1) return;

    gesture = {
      surface,
      pointerId: event.pointerId,
      target: event.target,
      startX: event.clientX,
      startY: event.clientY,
      samples: [{ time: event.timeStamp, x: event.clientX }],
      axis: 'pending',
      width: 0,
      motion: false,
      duration: 0,
      easing: DEFAULT_EASING,
      toLeft: null,
      toRight: null,
      markers: { left: null, right: null },
      offset: 0,
    };
  }

  function move(surface: Surface, event: PointerEvent) {
    const current = gesture;
    if (current?.surface !== surface || event.pointerId !== current.pointerId) return;

    const dx = event.clientX - current.startX;
    if (current.axis === 'pending') {
      current.axis = tabsSwipeAxis(dx, event.clientY - current.startY);
      if (current.axis === 'horizontal' && !lock(current, dx)) current.axis = 'vertical';
    }
    if (current.axis !== 'horizontal') return;

    current.samples.push({ time: event.timeStamp, x: event.clientX });
    follow(current, dx);
  }

  /** Decides whether the gesture is the family's, and reads the layout it needs, once. */
  function lock(current: Gesture, dx: number): boolean {
    const element = current.surface.element;
    const view = element.ownerDocument.defaultView;
    if (view === null) return false;

    const style = view.getComputedStyle(element);
    const edge = cssPixels(style.getPropertyValue('--_swipe-edge'), element, style) ?? DEFAULT_EDGE;
    if (current.startX < edge || current.startX > view.innerWidth - edge) return false;
    if (tabsSwipeHeld(current.target, element, dx)) return false;

    const width = element.getBoundingClientRect().width;
    if (width <= 0) return false;

    const rtl = style.direction === 'rtl';
    const tabs = options.tabs();
    const value = options.value();
    const declared = style.getPropertyValue('--_swipe-duration');
    current.width = width;
    current.duration = declared.trim() === '' ? DEFAULT_DURATION : parseDuration(declared);
    current.easing = style.getPropertyValue('--_swipe-easing').trim() || DEFAULT_EASING;
    current.motion =
      current.duration > 1 && !view.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    current.toLeft = tabsSwipeNeighbour(tabs, value, rtl ? -1 : 1);
    current.toRight = tabsSwipeNeighbour(tabs, value, rtl ? 1 : -1);
    if (current.motion) current.markers = planMarker(tabs, value, current);

    current.surface.animation?.cancel();
    current.surface.animation = null;
    try {
      element.setPointerCapture(current.pointerId);
    } catch {
      /* A pointer the platform has already released cannot be captured. */
    }
    element.addEventListener('touchmove', holdTouch, { passive: false });
    releaseClick?.();
    releaseClick = swallowNextClick(element.ownerDocument);

    return true;
  }

  function planMarker(tabs: readonly HTMLElement[], value: string | undefined, current: Gesture) {
    const element = options.marker();
    const selected = tabs.find((tab) => tab.getAttribute('data-value') === value);
    if (element === null || element.hidden || selected === undefined)
      return { left: null, right: null };

    const mark = element.getBoundingClientRect();
    const tab = selected.getBoundingClientRect();
    if (mark.width <= 0) return { left: null, right: null };

    const plan = (neighbour: HTMLElement | null): MarkerPlan | null => {
      if (neighbour === null) return null;
      const next = neighbour.getBoundingClientRect();
      /* The marker keeps its insets inside the tab it moves to. */
      const left = next.left + (mark.left - tab.left);
      const right = next.right - (tab.right - mark.right);
      return { element, shift: left - mark.left, ratio: (right - left) / mark.width };
    };

    return { left: plan(current.toLeft), right: plan(current.toRight) };
  }

  function follow(current: Gesture, dx: number) {
    const open = (dx < 0 ? current.toLeft : current.toRight) !== null;
    current.offset = tabsSwipeOffset(dx, current.width, open);
    if (!current.motion) return;

    current.surface.element.style.translate = `${String(current.offset)}px`;
    const plan = dx < 0 ? current.markers.left : current.markers.right;
    const other = dx < 0 ? current.markers.right : current.markers.left;
    if (plan === null) {
      if (other !== null) clearMarker(other.element);
      return;
    }

    const progress = Math.min(Math.abs(current.offset) / current.width, 1);
    plan.element.style.transformOrigin = '0 0';
    plan.element.style.translate = `${String(progress * plan.shift)}px`;
    plan.element.style.scale = `${String(1 + progress * (plan.ratio - 1))} 1`;
  }

  function release(surface: Surface, event: PointerEvent) {
    const current = gesture;
    if (current?.surface !== surface || event.pointerId !== current.pointerId) return;
    end(current);
    if (current.axis !== 'horizontal') return;

    /* A lift where the last move left the finger adds time and no travel. */
    if (current.samples.at(-1)?.x !== event.clientX) {
      current.samples.push({ time: event.timeStamp, x: event.clientX });
    }
    const dx = event.clientX - current.startX;
    const speed = tabsSwipeSpeed(current.samples, event.timeStamp);
    const neighbour = dx < 0 ? current.toLeft : current.toRight;
    const value = neighbour?.getAttribute('data-value') ?? null;

    if (value !== null && tabsSwipeCommits(dx, speed, current.width)) commit(current, value, event);
    else settle(current);
  }

  function commit(current: Gesture, value: string, event: PointerEvent) {
    const from = current.offset - Math.sign(current.offset) * current.width;
    const { duration, easing, motion } = current;
    /* Set before the request: a binding may show the panel while it answers. */
    entrance =
      motion && current.surface.kind === 'panel' ? { value, from, duration, easing } : null;

    if (!options.select(value, event)) {
      entrance = null;
      settle(current);
      return;
    }
    if (!motion) return;

    const element = current.surface.element;
    if (current.surface.kind === 'region') {
      element.style.removeProperty('translate');
      current.surface.animation = glide(element, from, duration, easing);
    } else {
      /* The panel on screen goes back to rest while the selected one renders. */
      settleSurface(current);
    }
    watchCommit(current, value);
  }

  /**
   * The marker is handed to the indicator, which measures it where the finger
   * left it and slides it on to the new tab. A request the application took
   * without moving the value leaves it there, so it is brought back.
   */
  function watchCommit(current: Gesture, value: string) {
    if (expiry !== null) clearTimeout(expiry);
    expiry = setTimeout(() => {
      expiry = null;
      if (options.value() === value) return;
      if (entrance?.value === value) entrance = null;
      settleMarker(current);
    }, current.duration);
  }

  function settle(current: Gesture) {
    if (!current.motion) return;
    settleSurface(current);
    settleMarker(current);
  }

  function settleSurface(current: Gesture) {
    const element = current.surface.element;
    element.style.removeProperty('translate');
    current.surface.animation?.cancel();
    current.surface.animation =
      current.offset === 0
        ? null
        : glide(element, current.offset, current.duration, current.easing);
  }

  function settleMarker(current: Gesture) {
    for (const plan of [current.markers.left, current.markers.right]) {
      if (plan === null || plan.element.style.translate === '') continue;
      const { scale, translate } = plan.element.style;
      clearMarker(plan.element);
      if (typeof plan.element.animate !== 'function') continue;
      plan.element.animate(
        [
          { translate, scale, transformOrigin: '0 0' },
          { translate: '0px', scale: '1 1', transformOrigin: '0 0' },
        ],
        { duration: current.duration, easing: current.easing },
      );
    }
  }

  function cancel() {
    const current = gesture;
    if (current === null) return;
    end(current);
    if (current.axis === 'horizontal') settle(current);
  }

  function end(current: Gesture) {
    gesture = null;
    current.surface.element.removeEventListener('touchmove', holdTouch);
  }

  function show(element: HTMLElement, value: string) {
    const pending = entrance;
    if (pending?.value !== value) return;
    entrance = null;

    if (!surfaces.has(element)) return;
    element.style.removeProperty('translate');
    glide(element, pending.from, pending.duration, pending.easing);
  }

  function destroy() {
    cancel();
    for (const detach of [...surfaces.values()]) detach();
    releaseClick?.();
    releaseClick = null;
    if (expiry !== null) clearTimeout(expiry);
    for (const doc of documents) {
      doc.removeEventListener('pointerdown', onAnyDown, { capture: true });
      doc.removeEventListener('pointerup', onAnyUp, { capture: true });
      doc.removeEventListener('pointercancel', onAnyUp, { capture: true });
      doc.removeEventListener('visibilitychange', cancel);
      doc.defaultView?.removeEventListener('resize', cancel);
    }
    documents = [];
  }

  return { attach, show, destroy };
}

/** The axis a move has taken, once it has gone `TABS_SWIPE_LOCK_DISTANCE` pixels. */
export function tabsSwipeAxis(dx: number, dy: number): TabsSwipeAxis {
  if (Math.hypot(dx, dy) < TABS_SWIPE_LOCK_DISTANCE) return 'pending';
  const angle = (Math.atan2(Math.abs(dy), Math.abs(dx)) * 180) / Math.PI;

  return angle < TABS_SWIPE_LOCK_ANGLE ? 'horizontal' : 'vertical';
}

/**
 * Where the surface stands for a finger `dx` pixels from its start: with the
 * finger while there is a tab that way, and behind it past the last one.
 */
export function tabsSwipeOffset(dx: number, width: number, open: boolean): number {
  if (open) return Math.max(-width, Math.min(width, dx));

  return Math.sign(dx) * Math.min(Math.abs(dx) * RESISTANCE, width * RESISTANCE_LIMIT);
}

/** Whether a release `dx` pixels away at `speed` pixels a millisecond selects. */
export function tabsSwipeCommits(dx: number, speed: number, width: number): boolean {
  const distance = Math.abs(dx);
  if (distance > width * TABS_SWIPE_COMMIT_SHARE) return true;

  return (
    distance >= TABS_SWIPE_COMMIT_DISTANCE &&
    Math.abs(speed) > TABS_SWIPE_COMMIT_SPEED &&
    Math.sign(speed) === Math.sign(dx)
  );
}

/** Pixels a millisecond over the last `SPEED_WINDOW` milliseconds before `now`. */
export function tabsSwipeSpeed(samples: readonly TabsSwipeSample[], now: number): number {
  const recent = samples.filter((sample) => now - sample.time <= SPEED_WINDOW);
  const first = recent[0];
  const last = recent.at(-1);
  if (first === undefined || last === undefined || last.time <= first.time) return 0;

  return (last.x - first.x) / (last.time - first.time);
}

/** The first enabled tab `step` places from the selected one, with no wrapping. */
export function tabsSwipeNeighbour(
  tabs: readonly HTMLElement[],
  value: string | undefined,
  step: 1 | -1,
): HTMLElement | null {
  const index = tabs.findIndex((tab) => tab.getAttribute('data-value') === value);
  if (index === -1 || value === undefined) return null;

  for (let at = index + step; at >= 0 && at < tabs.length; at += step) {
    const tab = tabs[at]!;
    if (!tab.hasAttribute('disabled') && tab.getAttribute('aria-disabled') !== 'true') return tab;
  }

  return null;
}

/**
 * Whether content between the pressed element and the surface owns a
 * horizontal move: a field, a carousel, a slider, an opt-out, or a scroller
 * that can still scroll the way the finger goes.
 */
export function tabsSwipeHeld(
  target: EventTarget | null,
  surface: HTMLElement,
  dx: number,
): boolean {
  if (!(target instanceof Element)) return false;

  const held = target.closest(HELD_SELECTOR);
  if (held !== null && surface.contains(held)) return true;

  for (
    let node: Element | null = target;
    node !== null && node !== surface;
    node = node.parentElement
  ) {
    if (scrollsToward(node, dx)) return true;
  }

  return false;
}

/** A finger moving left brings the content's right side into view. */
function scrollsToward(element: Element, dx: number): boolean {
  const range = element.scrollWidth - element.clientWidth;
  if (range <= 0) return false;

  const style = element.ownerDocument.defaultView?.getComputedStyle(element);
  if (style === undefined || !/^(auto|scroll|overlay)$/.test(style.overflowX)) return false;

  const rtl = style.direction === 'rtl';
  const least = rtl ? -range : 0;
  const most = rtl ? 0 : range;

  return dx < 0 ? element.scrollLeft < most - 1 : element.scrollLeft > least + 1;
}

/** A length a theme may write in `px` or `rem`, in pixels; null when it is neither. */
function cssPixels(value: string, element: Element, style: CSSStyleDeclaration): number | null {
  const text = value.trim();
  const number = Number.parseFloat(text);
  if (!Number.isFinite(number)) return null;
  if (text.endsWith('rem')) return number * rootFontSize(element);
  if (text.endsWith('em')) return number * (Number.parseFloat(style.fontSize) || 16);
  if (text.endsWith('px') || number === 0) return number;

  return null;
}

function rootFontSize(element: Element): number {
  const root = element.ownerDocument.documentElement;
  const view = element.ownerDocument.defaultView;

  return Number.parseFloat(view?.getComputedStyle(root).fontSize ?? '') || 16;
}

/** The surface slides from `from` pixels back to rest, on the compositor. */
function glide(
  element: HTMLElement,
  from: number,
  duration: number,
  easing: string,
): Animation | null {
  if (typeof element.animate !== 'function') return null;

  return element.animate([{ translate: `${String(from)}px` }, { translate: '0px' }], {
    duration,
    easing,
  });
}

function clearMarker(element: HTMLElement) {
  element.style.removeProperty('translate');
  element.style.removeProperty('scale');
  element.style.removeProperty('transform-origin');
}

/** A horizontal swipe the family took is not also a scroll. */
function holdTouch(event: TouchEvent) {
  if (event.cancelable) event.preventDefault();
}

/**
 * The click a swipe's release can produce lands on whatever was under the
 * finger. The next one made by a pointer is swallowed; the next press ends
 * the wait, and a click from the keyboard reports no detail and passes.
 */
function swallowNextClick(doc: Document): () => void {
  const swallow = (event: MouseEvent) => {
    if (event.detail === 0) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    release();
  };
  const release = () => {
    doc.removeEventListener('click', swallow, true);
    doc.removeEventListener('pointerdown', release, true);
  };
  doc.addEventListener('click', swallow, true);
  doc.addEventListener('pointerdown', release, true);

  return release;
}
