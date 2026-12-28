/**
 * Which way a scroller is moving, how far it has gone that way and how far it
 * is from its top: the one reading a header that hides, a tab bar that steps
 * aside and a floating button that folds all react to.
 *
 * One listener per scroller, shared by every observer, so the three see the
 * same direction on the same event and never disagree for a frame. A turn
 * needs more than `SCROLL_DIRECTION_THRESHOLD` pixels back, so the jitter a
 * finger leaves at the end of a swipe is not a turn. A rubber band past either
 * edge is clamped away, so the bounce at the top is not a scroll up.
 */

export type ScrollDirection = 'up' | 'down';

export interface ScrollMotion {
  /** The way the scroller is moving, or `null` until it has moved past the threshold. */
  readonly direction: ScrollDirection | null;
  /** The distance from the top, in pixels, clamped to the scrollable range. */
  readonly top: number;
  /** What this event moved, in pixels: positive down, negative up. */
  readonly delta: number;
  /** How far the scroller has moved in `direction` since it last turned, in pixels. */
  readonly travel: number;
  /** The speed of this event's step in pixels per millisecond: positive down, negative up. */
  readonly velocity: number;
}

export type ScrollMotionListener = (motion: ScrollMotion) => void;

/** A turn needs more than this many pixels against the current direction. */
export const SCROLL_DIRECTION_THRESHOLD = 4;

interface Source {
  listeners: Set<ScrollMotionListener>;
  stop: () => void;
}

const sources = new WeakMap<EventTarget, Source>();

/**
 * Calls `listener` on every scroll of `scroller` that moves it, or of the
 * window when `scroller` is `null`. Returns the call that stops observing.
 */
export function observeScrollDirection(
  scroller: HTMLElement | null,
  listener: ScrollMotionListener,
  view: Window = window,
): () => void {
  const target: EventTarget = scroller ?? view;
  let source = sources.get(target);
  if (source === undefined) {
    source = createSource(scroller, view, target);
    sources.set(target, source);
  }

  source.listeners.add(listener);

  return () => {
    const current = sources.get(target);
    if (current === undefined || !current.listeners.delete(listener)) return;
    if (current.listeners.size > 0) return;

    current.stop();
    sources.delete(target);
  };
}

function createSource(scroller: HTMLElement | null, view: Window, target: EventTarget): Source {
  const listeners = new Set<ScrollMotionListener>();
  let top = read(scroller, view);
  let time = performance.now();
  let direction: ScrollDirection | null = null;
  /** Where the current direction began. */
  let turn = top;
  /** The furthest point reached in the current direction, or the start while there is none. */
  let peak = top;

  function onScroll() {
    const next = read(scroller, view);
    const delta = next - top;
    if (delta === 0) return;

    const now = performance.now();
    const velocity = now > time ? delta / (now - time) : 0;
    top = next;
    time = now;
    turnIfPast();
    const motion: ScrollMotion = {
      direction,
      top,
      delta,
      travel: direction === null ? 0 : Math.abs(top - turn),
      velocity,
    };

    for (const listener of [...listeners]) listener(motion);
  }

  function turnIfPast() {
    if (direction === 'down' && top > peak) peak = top;
    if (direction === 'up' && top < peak) peak = top;
    if (Math.abs(top - peak) <= SCROLL_DIRECTION_THRESHOLD) return;

    direction = top > peak ? 'down' : 'up';
    turn = peak;
    peak = top;
  }

  target.addEventListener('scroll', onScroll, { passive: true });

  return {
    listeners,
    stop: () => target.removeEventListener('scroll', onScroll),
  };
}

/** The scroll position, clamped so a rubber band past either edge reads as the edge. */
function read(scroller: HTMLElement | null, view: Window) {
  if (scroller === null) {
    const max = view.document.documentElement.scrollHeight - view.innerHeight;

    return clamp(view.scrollY, max);
  }

  return clamp(scroller.scrollTop, scroller.scrollHeight - scroller.clientHeight);
}

function clamp(top: number, max: number) {
  return Math.min(Math.max(top, 0), Math.max(max, 0));
}
