/**
 * Where the pointer last stood over an element, for a layer that follows it.
 *
 * A tooltip over a chart, a table row or a long bar has no small point to
 * stand against: centered on the element, it stands far from where the reader
 * is looking. Following the pointer, it stands beside the pointer instead. A
 * trigger notes its own pointer events here, and the positioner reads the
 * point when the layer opens; a layer opened from the keyboard finds none and
 * stands against the element.
 */

/**
 * How a layer follows the pointer. `both` stands it at the pointer; `x` takes
 * the pointer's horizontal position and the element's edge, as a tooltip over
 * a bar of a chart does; `y` the converse; `entry` stands it where the
 * pointer entered and holds it there.
 */
export type PointerFollow = 'both' | 'x' | 'y' | 'entry';

/**
 * How a family's `followPointer` reads: `false` stands the layer against the
 * element, `true` follows on both axes, and the other three are the modes.
 */
export type FollowPointer = boolean | Exclude<PointerFollow, 'both'>;

/** The positioner's mode for a family's `followPointer`. */
export function pointerFollow(value: FollowPointer): PointerFollow | undefined {
  if (value === false) return undefined;

  return value === true ? 'both' : value;
}

/** A pointer position in viewport coordinates. */
export interface PointerPoint {
  readonly x: number;
  readonly y: number;
}

/** The part of a pointer event the record reads, so a framework's own event fits. */
export interface PointerNote {
  readonly type: string;
  readonly clientX: number;
  readonly clientY: number;
  readonly pointerType: string;
}

const points = new WeakMap<Element, PointerPoint>();

/**
 * Notes a pointer event that reached `element`. A leave, a cancel or a touch
 * forgets the point: a touch has no hover to follow, and a point left behind
 * by a pointer that moved away would place a later opening from the keyboard
 * where the pointer used to be.
 */
export function notePointer(element: Element, event: PointerNote): void {
  if (
    event.type === 'pointerleave' ||
    event.type === 'pointercancel' ||
    event.pointerType === 'touch'
  ) {
    points.delete(element);
    return;
  }

  points.set(element, { x: event.clientX, y: event.clientY });
}

/** The point last noted over `element`, or none. */
export function pointerAt(element: Element): PointerPoint | undefined {
  return points.get(element);
}

/** The rectangle a following layer is placed against: zero wide along each axis it follows. */
export function followRect(element: Element, point: PointerPoint, follow: PointerFollow): DOMRect {
  const box = element.getBoundingClientRect();
  if (follow === 'x') return new DOMRect(point.x, box.top, 0, box.height);
  if (follow === 'y') return new DOMRect(box.left, point.y, box.width, 0);

  return new DOMRect(point.x, point.y, 0, 0);
}
