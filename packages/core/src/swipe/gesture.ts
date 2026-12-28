/**
 * What a horizontal swipe needs to know whichever family owns it: which axis a
 * finger took, whether the content under it owns the move, how fast it was
 * going at the release, and how to keep the click and the scroll that follow
 * from reaching the page. `tabs` moves its selection with it, and a row of
 * `list-item` its actions.
 */

/** Pixels a pointer moves before the gesture decides its axis. */
export const SWIPE_LOCK_DISTANCE = 10;
/** Degrees from the horizontal axis under which a move is a swipe. */
export const SWIPE_LOCK_ANGLE = 30;

/** Milliseconds of moves the release speed is measured over. */
const SPEED_WINDOW = 100;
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

/** The moves a swipe took, for the surfaces around it that hear them next. */
const claimed = new WeakSet<Event>();

/** Which way a move goes once it has travelled far enough to say. */
export type SwipeAxis = 'pending' | 'horizontal' | 'vertical';

export interface SwipeSample {
  /** The event's time stamp, in milliseconds. */
  readonly time: number;
  /** The pointer's horizontal position, in pixels. */
  readonly x: number;
}

/** The axis a move has taken, once it has gone `SWIPE_LOCK_DISTANCE` pixels. */
export function swipeAxis(dx: number, dy: number, within = SWIPE_LOCK_ANGLE): SwipeAxis {
  if (Math.hypot(dx, dy) < SWIPE_LOCK_DISTANCE) return 'pending';
  const angle = (Math.atan2(Math.abs(dy), Math.abs(dx)) * 180) / Math.PI;

  return angle < within ? 'horizontal' : 'vertical';
}

/** Pixels a millisecond over the last `SPEED_WINDOW` milliseconds before `now`. */
export function swipeSpeed(samples: readonly SwipeSample[], now: number): number {
  const recent = samples.filter((sample) => now - sample.time <= SPEED_WINDOW);
  const first = recent[0];
  const last = recent.at(-1);
  if (first === undefined || last === undefined || last.time <= first.time) return 0;

  return (last.x - first.x) / (last.time - first.time);
}

/**
 * Whether content between the pressed element and the surface owns a
 * horizontal move: a field, a carousel, a slider, an opt-out, or a scroller
 * that can still scroll the way the finger goes.
 */
export function swipeHeld(target: EventTarget | null, surface: HTMLElement, dx: number): boolean {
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

/** Marks a move as taken, so a swipe surface around this one leaves it alone. */
export function claimSwipe(event: Event): void {
  claimed.add(event);
}

/** Whether a surface inside this one took the move. */
export function swipeClaimed(event: Event): boolean {
  return claimed.has(event);
}

/** A horizontal swipe the family took is not also a scroll. */
export function holdTouch(event: TouchEvent) {
  if (event.cancelable) event.preventDefault();
}

/**
 * The click a swipe's release can produce lands on whatever was under the
 * finger. The next one made by a pointer is swallowed; the next press ends
 * the wait, and a click from the keyboard reports no detail and passes.
 */
export function swallowNextClick(doc: Document): () => void {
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
