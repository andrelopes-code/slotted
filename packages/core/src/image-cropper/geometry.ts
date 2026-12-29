/**
 * The arithmetic of a crop. Pure functions, no DOM.
 *
 * A crop is a rectangle over the picture once it is mirrored, then turned: its
 * corner is measured from the corner of the box that holds the turned picture.
 * The zoom is derived from it, so the two cannot disagree.
 */

import { clamp } from '../measure';
import type { Point, Size } from '../media-viewer';

export type CropShape = 'rect' | 'circle';
/** `cover` keeps the picture over the whole frame; `contain` lets it stand whole inside. */
export type CropFit = 'cover' | 'contain';
export type CropAxis = 'horizontal' | 'vertical';
export type CropHandle = 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | 'nw';

/** What is kept of a picture, in its own pixels. Plain data: save it, and hand it back as `value`. */
export interface ImageCrop extends Size, Point {
  /** Clockwise degrees, more than -180 and at most 180. */
  readonly rotation: number;
  readonly flipX: boolean;
  readonly flipY: boolean;
}

/** What a crop answers to. */
export interface CropRules {
  /** Width over height; `null` leaves the ratio to the reader. */
  readonly aspectRatio: number | null;
  readonly fit: CropFit;
  readonly maxZoom: number;
  /** The smallest crop accepted, in pixels of the picture. */
  readonly minWidth: number;
  readonly minHeight: number;
}

/** How a crop is painted: the picture's place under a frame of one unit of width. */
export interface CropView {
  /** The spot of the picture under the center of the frame, as shares of the picture from its center. */
  readonly x: number;
  readonly y: number;
  /** The width of the frame over the width of the picture. */
  readonly span: number;
  /** The ratio of the frame. */
  readonly ratio: number;
  /** Degrees; `near` keeps it on the shortest way from the one painted before. */
  readonly rotation: number;
  readonly flipX: boolean;
  readonly flipY: boolean;
}

const CENTER: Point = { x: 0.5, y: 0.5 };
const COVER: CropRules = {
  aspectRatio: null,
  fit: 'cover',
  maxZoom: Infinity,
  minWidth: 1,
  minHeight: 1,
};
/** A crop whose ratio is this many pixels off the rule was made for another ratio. */
const RATIO_SLACK = 1.5;
const SEARCH_STEPS = 24;

/** The box that holds the picture once it is turned by `rotation`. */
export function cropBounds(size: Size, rotation: number): Size {
  const { cos, sin } = turn(rotation);

  return {
    width: size.width * Math.abs(cos) + size.height * Math.abs(sin),
    height: size.width * Math.abs(sin) + size.height * Math.abs(cos),
  };
}

/** The largest crop the rules allow, at the center of the picture as it was opened. */
export function largestCrop(size: Size, rules: CropRules): ImageCrop {
  const ratio = rules.aspectRatio ?? size.width / size.height;
  const width = largestWidth(ratio, 0, size, rules.fit);
  const height = width / ratio;

  return {
    x: (size.width - width) / 2,
    y: (size.height - height) / 2,
    width,
    height,
    rotation: 0,
    flipX: false,
    flipY: false,
  };
}

/**
 * The nearest crop the rules accept. A crop made for another ratio keeps its
 * center and its zoom.
 */
export function fitCrop(crop: ImageCrop, size: Size, rules: CropRules): ImageCrop {
  const own = crop.width / crop.height;
  const ratio = rules.aspectRatio ?? own;
  const kept = Math.abs(crop.width / ratio - crop.height) <= RATIO_SLACK;
  const width = kept
    ? crop.width
    : largestWidth(ratio, crop.rotation, size, rules.fit) / cropZoom(crop, size, rules.fit);

  return placed(crop, focus(crop, size), width, ratio, crop.rotation, size, rules);
}

/** How far the crop is zoomed in: 1 is the largest crop of its ratio at its angle. */
export function cropZoom(crop: ImageCrop, size: Size, fit: CropFit): number {
  return largestWidth(crop.width / crop.height, crop.rotation, size, fit) / crop.width;
}

/** The highest zoom the rules leave to a crop: `maxZoom`, or where the smallest crop is reached. */
export function highestZoom(crop: ImageCrop, size: Size, rules: CropRules): number {
  const ratio = rules.aspectRatio ?? crop.width / crop.height;
  const largest = largestWidth(ratio, crop.rotation, size, rules.fit);

  return largest / smallestWidth(ratio, largest, rules);
}

/** Whether the picture itself is smaller than the smallest crop accepted. */
export function isUndersized(crop: ImageCrop, size: Size, rules: CropRules): boolean {
  const ratio = rules.aspectRatio ?? crop.width / crop.height;
  const largest = largestWidth(ratio, crop.rotation, size, rules.fit);

  return largest < rules.minWidth || largest / ratio < rules.minHeight;
}

/** Zooms around a spot of the frame, given as shares of it; the center when absent. */
export function zoomCrop(
  crop: ImageCrop,
  zoom: number,
  size: Size,
  rules: CropRules,
  spot: Point = CENTER,
): ImageCrop {
  const width = (crop.width * cropZoom(crop, size, rules.fit)) / Math.max(zoom, 1);
  const largest = crop.width * cropZoom(crop, size, rules.fit);
  const ratio = crop.width / crop.height;
  const next = clamp(width, smallestWidth(ratio, largest, rules), largest);

  return fitCrop(
    {
      ...crop,
      x: crop.x + spot.x * (crop.width - next),
      y: crop.y + (spot.y * (crop.width - next)) / ratio,
      width: next,
      height: next / ratio,
    },
    size,
    rules,
  );
}

/** Moves the crop over the picture, in pixels of the picture. */
export function moveCrop(crop: ImageCrop, by: Point, size: Size, rules: CropRules): ImageCrop {
  return fitCrop({ ...crop, x: crop.x + by.x, y: crop.y + by.y }, size, rules);
}

/** Turns the picture to an angle. The zoom and the spot at the center of the frame are kept. */
export function turnCrop(
  crop: ImageCrop,
  rotation: number,
  size: Size,
  rules: CropRules,
): ImageCrop {
  const ratio = crop.width / crop.height;
  const width = largestWidth(ratio, rotation, size, rules.fit) / cropZoom(crop, size, rules.fit);

  return placed(crop, focus(crop, size), width, ratio, rotation, size, rules);
}

/** Turns the picture a quarter. A free ratio turns with it, so the crop holds the same pixels. */
export function quarterTurnCrop(
  crop: ImageCrop,
  direction: 1 | -1,
  size: Size,
  rules: CropRules,
): ImageCrop {
  const rotation = crop.rotation + 90 * direction;
  if (rules.aspectRatio !== null) return turnCrop(crop, rotation, size, rules);

  const spot = focus(crop, size);

  return placed(crop, spot, crop.height, crop.height / crop.width, rotation, size, rules);
}

/** Mirrors what the frame shows: a picture that leans one way then leans the other. */
export function flipCrop(crop: ImageCrop, axis: CropAxis, size: Size): ImageCrop {
  const bounds = cropBounds(size, crop.rotation);
  const mirrored = { ...crop, rotation: normalAngle(-crop.rotation) };

  return axis === 'horizontal'
    ? { ...mirrored, x: bounds.width - crop.x - crop.width, flipX: !crop.flipX }
    : { ...mirrored, y: bounds.height - crop.y - crop.height, flipY: !crop.flipY };
}

/**
 * Moves the edges a handle holds, as far as the picture and the smallest crop
 * let them. The opposite edges stand still, and each axis stops on its own.
 */
export function resizeCrop(
  crop: ImageCrop,
  handle: CropHandle,
  by: Point,
  size: Size,
  rules: CropRules,
): ImageCrop {
  const across = handle.includes('w') ? -1 : handle.includes('e') ? 1 : 0;
  const down = handle.startsWith('n') ? -1 : handle.startsWith('s') ? 1 : 0;
  const wide = furthest(crop, size, rules, (share) => stretched(crop, across, by.x * share, 0, 0));

  return furthest(wide, size, rules, (share) => stretched(wide, 0, 0, down, by.y * share));
}

/** Whole pixels, for a value that is saved or sent. Never larger than the crop it rounds. */
export function wholeCrop(crop: ImageCrop, size: Size): ImageCrop {
  const width = Math.max(1, Math.floor(crop.width + 0.001));
  const height = Math.max(1, Math.floor(crop.height + 0.001));
  const bounds = cropBounds(size, crop.rotation);
  const inside = (value: number, length: number, room: number) =>
    room >= length ? clamp(Math.round(value), 0, Math.floor(room - length)) : Math.round(value);

  return {
    ...crop,
    x: inside(crop.x, width, bounds.width) || 0,
    y: inside(crop.y, height, bounds.height) || 0,
    width,
    height,
    rotation: Number(crop.rotation.toFixed(2)) || 0,
  };
}

/**
 * The part of the picture a value stands for, in the file and in the frame at
 * rest. Whole pixels put a corner a fraction outside a picture that leans; this
 * brings it back in.
 */
export function drawnCrop(crop: ImageCrop, size: Size): ImageCrop {
  const inside = fitCrop(crop, size, COVER);
  const near = (['x', 'y', 'width', 'height'] as const).every(
    (key) => Math.abs(inside[key] - crop[key]) < 1.5,
  );

  return near ? inside : crop;
}

/**
 * The crop a cropper shows for a value: the largest one for none, the value
 * itself while it is within a pixel of the rules, and the nearest crop the
 * rules accept otherwise. A value a pixel off came from rounding.
 */
export function acceptedCrop(value: ImageCrop | null, size: Size, rules: CropRules): ImageCrop {
  if (value === null) return wholeCrop(largestCrop(size, rules), size);

  const fitted = wholeCrop(fitCrop(value, size, rules), size);
  const isClose = (['x', 'y', 'width', 'height', 'rotation'] as const).every(
    (key) => Math.abs(fitted[key] - value[key]) <= 1,
  );

  return isClose ? value : fitted;
}

/** How far along its room a crop stands, in hundredths; the middle when it has none. */
export function cropPlace(crop: ImageCrop, size: Size): Point {
  const bounds = cropBounds(size, crop.rotation);
  const along = (at: number, room: number) => (room < 1 ? 50 : Math.round((at / room) * 100));

  return {
    x: along(crop.x, bounds.width - crop.width),
    y: along(crop.y, bounds.height - crop.height),
  };
}

/** Whether two crops hold the same pixels in the same way: says when a crop saved before was changed. */
export function sameCrop(a: ImageCrop | null, b: ImageCrop | null): boolean {
  if (a === null || b === null) return a === b;

  return (
    a.x === b.x &&
    a.y === b.y &&
    a.width === b.width &&
    a.height === b.height &&
    a.rotation === b.rotation &&
    a.flipX === b.flipX &&
    a.flipY === b.flipY
  );
}

/**
 * Where to paint the picture for a crop. The mirror is applied last, so a
 * mirrored picture leans the other way: the angle painted is the angle before
 * the mirror, and a mirror alone moves nothing else.
 */
export function cropView(crop: ImageCrop, size: Size, near = 0): CropView {
  const spot = focus(crop, size);
  const mirrored = crop.flipX !== crop.flipY;
  const angle = mirrored ? -crop.rotation : crop.rotation;

  return {
    x: ((crop.flipX ? -1 : 1) * spot.x) / size.width || 0,
    y: ((crop.flipY ? -1 : 1) * spot.y) / size.height || 0,
    span: crop.width / size.width,
    ratio: crop.width / crop.height,
    rotation: near + normalAngle(angle - near) || 0,
    flipX: crop.flipX,
    flipY: crop.flipY,
  };
}

/** The crop a painting shows, at the angle and the ratio of this one. The inverse of `cropView`. */
export function cropAt(
  crop: ImageCrop,
  view: Pick<CropView, 'x' | 'y' | 'span'>,
  size: Size,
): ImageCrop {
  const { cos, sin } = turn(crop.rotation);
  const bounds = cropBounds(size, crop.rotation);
  const spot = {
    x: view.x * size.width * (crop.flipX ? -1 : 1),
    y: view.y * size.height * (crop.flipY ? -1 : 1),
  };
  const width = view.span * size.width;
  const height = (width * crop.height) / crop.width;

  return {
    ...crop,
    x: (bounds.width - width) / 2 + spot.x * cos - spot.y * sin,
    y: (bounds.height - height) / 2 + spot.x * sin + spot.y * cos,
    width,
    height,
  };
}

/** The same angle, more than -180 and at most 180. */
export function normalAngle(angle: number): number {
  const turned = ((((angle + 180) % 360) + 360) % 360) - 180;

  return turned === -180 ? 180 : turned || 0;
}

/**
 * The part of an angle the straighten ruler holds, from -45 to 45. The two
 * ends are one angle, a quarter turn apart: `near` is the reading before, and
 * decides which end is meant.
 */
export function straightenAngle(rotation: number, near = 0): number {
  const lean = rotation - 90 * Math.round(rotation / 90) || 0;

  return Math.abs(lean) === 45 ? (near < 0 ? -45 : 45) : lean;
}

/** The spot of the mirrored picture under the center of the crop, from the picture's center. */
function focus(crop: ImageCrop, size: Size): Point {
  const { cos, sin } = turn(crop.rotation);
  const bounds = cropBounds(size, crop.rotation);
  const x = crop.x + (crop.width - bounds.width) / 2;
  const y = crop.y + (crop.height - bounds.height) / 2;

  return { x: x * cos + y * sin, y: y * cos - x * sin };
}

/** A crop of this width around a spot, brought inside the limits. */
function placed(
  crop: ImageCrop,
  spot: Point,
  width: number,
  ratio: number,
  rotation: number,
  size: Size,
  rules: CropRules,
): ImageCrop {
  const largest = largestWidth(ratio, rotation, size, rules.fit);
  const held = clamp(width, smallestWidth(ratio, largest, rules), largest);
  const box = { width: held, height: held / ratio };
  const inside = bounded(spot, box, rotation, size, rules.fit);
  const { cos, sin } = turn(rotation);
  const bounds = cropBounds(size, rotation);

  return {
    ...crop,
    ...box,
    x: inside.x * cos - inside.y * sin + (bounds.width - box.width) / 2,
    y: inside.x * sin + inside.y * cos + (bounds.height - box.height) / 2,
    rotation: normalAngle(rotation),
  };
}

/** The spot nearest to this one that leaves no edge of the picture inside the frame. */
function bounded(spot: Point, box: Size, rotation: number, size: Size, fit: CropFit): Point {
  const { cos, sin } = turn(rotation);
  if (fit === 'cover') {
    const reach = cropBounds(box, rotation);

    return {
      x: within(spot.x, (size.width - reach.width) / 2),
      y: within(spot.y, (size.height - reach.height) / 2),
    };
  }

  const bounds = cropBounds(size, rotation);
  const x = within(spot.x * cos - spot.y * sin, (bounds.width - box.width) / 2);
  const y = within(spot.x * sin + spot.y * cos, (bounds.height - box.height) / 2);

  return { x: x * cos + y * sin, y: y * cos - x * sin };
}

function largestWidth(ratio: number, rotation: number, size: Size, fit: CropFit): number {
  const bounds = cropBounds(size, rotation);
  if (fit === 'contain') return Math.max(bounds.width, bounds.height * ratio);

  const reach = cropBounds({ width: 1, height: 1 / ratio }, rotation);

  return Math.min(size.width / reach.width, size.height / reach.height);
}

function smallestWidth(ratio: number, largest: number, rules: CropRules): number {
  const least = Math.max(largest / rules.maxZoom, rules.minWidth, rules.minHeight * ratio);

  return Math.min(largest, least);
}

function stretched(
  crop: ImageCrop,
  across: number,
  dx: number,
  down: number,
  dy: number,
): ImageCrop {
  return {
    ...crop,
    x: across < 0 ? crop.x + dx : crop.x,
    y: down < 0 ? crop.y + dy : crop.y,
    width: crop.width + across * dx,
    height: crop.height + down * dy,
  };
}

/** The furthest the change goes before a rule refuses it. */
function furthest(
  crop: ImageCrop,
  size: Size,
  rules: CropRules,
  at: (share: number) => ImageCrop,
): ImageCrop {
  if (accepted(at(1), crop, size, rules)) return at(1);

  let low = 0;
  let high = 1;
  for (let step = 0; step < SEARCH_STEPS; step += 1) {
    const middle = (low + high) / 2;
    if (accepted(at(middle), crop, size, rules)) low = middle;
    else high = middle;
  }

  return at(low);
}

/** A crop that already broke a rule before the change is not held to it. */
function accepted(next: ImageCrop, from: ImageCrop, size: Size, rules: CropRules): boolean {
  if (next.width <= 0 || next.height <= 0) return false;

  const ratio = next.width / next.height;
  const largest = largestWidth(ratio, next.rotation, size, rules.fit);
  const least = largest / rules.maxZoom;
  if (next.width < Math.min(from.width, Math.max(rules.minWidth, least)) - 0.001) return false;
  if (next.height < Math.min(from.height, Math.max(rules.minHeight, least / ratio)) - 0.001) {
    return false;
  }

  const spot = focus(next, size);
  const inside = bounded(spot, next, next.rotation, size, rules.fit);

  return (
    next.width <= largest + 0.001 &&
    Math.abs(inside.x - spot.x) < 0.001 &&
    Math.abs(inside.y - spot.y) < 0.001
  );
}

function within(value: number, limit: number): number {
  const room = Math.max(0, limit);

  return clamp(value, -room, room);
}

function turn(rotation: number): { cos: number; sin: number } {
  const angle = (rotation * Math.PI) / 180;

  return {
    cos: Number(Math.cos(angle).toFixed(12)),
    sin: Number(Math.sin(angle).toFixed(12)),
  };
}
