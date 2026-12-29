/**
 * The stage of a cropper: the picture moves under a frame that stands still.
 * The controller turns the pointers, the wheel and the keys into crops, and
 * asks for each one; it never holds the value. A binding owns it, controlled
 * or not, and calls `update()` once the value it accepted is rendered.
 *
 * What is drawn under a hand comes from the crop before it is rounded to whole
 * pixels: a picture turned or zoomed by a hundredth moves by a hundredth. At
 * rest it is the rounded crop, so the frame shows what the file will hold. The room left to
 * the frame is the content box of the stage, read by an observer, so a stage
 * that opens inside a dialog, or that changes size, needs no word from here.
 *
 * Nothing reads `document` at import time.
 */

import type { Point, Size } from '../media-viewer';
import { wheelZoom } from '../media-viewer';
import {
  cropAt,
  cropView,
  cropZoom,
  drawnCrop,
  fitCrop,
  flipCrop,
  moveCrop,
  quarterTurnCrop,
  resizeCrop,
  sameCrop,
  turnCrop,
  wholeCrop,
  zoomCrop,
} from './geometry';
import type { CropAxis, CropHandle, CropRules, ImageCrop } from './geometry';
import { createCropPainter } from './painter';
import type { CropDrawing, CropTravel } from './painter';

export type CropReason = 'pointer' | 'keyboard' | 'programmatic';

export interface CropStageState {
  /** The picture's own size; `null` until it is open. */
  readonly size: Size | null;
  readonly crop: ImageCrop | null;
  readonly rules: CropRules;
  readonly zoomStep: number;
  readonly disabled: boolean;
}

export interface CropStageOptions {
  /** The family's root: it carries `data-ready`, `data-interacting` and what a preview draws. */
  readonly root: HTMLElement;
  /** `[data-part="stage"]`, around the picture and `[data-part="viewport"]`. */
  readonly stage: HTMLElement;
  readonly getState: () => CropStageState;
  readonly onRequest: (crop: ImageCrop, reason: CropReason, event: unknown) => void;
  /** A gesture ended, or a key or a button did its work. */
  readonly onCommit: (crop: ImageCrop, reason: CropReason, event: unknown) => void;
}

export interface CropMove {
  readonly reason: CropReason;
  readonly event?: unknown;
  /** The control is being dragged: stay with it, and wait for `release` to commit. */
  readonly follow?: boolean;
}

export interface CropStageHandle {
  /** Draw the value the binding rendered. */
  update(): void;
  zoomTo(zoom: number, move: CropMove): void;
  turnTo(rotation: number, move: CropMove): void;
  quarterTurn(direction: 1 | -1, move: CropMove): void;
  flip(axis: CropAxis, move: CropMove): void;
  set(crop: ImageCrop, move: CropMove): void;
  /** The drag of a control ended. */
  release(move: CropMove): void;
  destroy(): void;
}

interface Gesture {
  readonly start: ImageCrop;
  /** The frame the gesture is measured against, in the window. */
  readonly frame: { left: number; top: number; width: number; height: number };
  readonly middle: Point;
  readonly spread: number;
  readonly handle: CropHandle | null;
}

/** A drag past the edge follows the pointer this much at first, and less the further it goes. */
const GIVE = 0.55;
/** A release faster than this, in pixels a millisecond, goes this many milliseconds further. */
const GLIDE_FROM = 0.3;
const GLIDE = 140;
/** A pointer that rested this long before the release was not thrown. */
const REST = 60;
/** A wheel turns in notches of about a hundred pixels; a trackpad sends a run of small ones. */
const NOTCH = 40;
const WHEEL_END = 180;
const KEY_SHARE = 0.01;

/** Drives the stage of an image cropper: drag, pinch, wheel, handles and keys. */
export function createCropStage(options: CropStageOptions): CropStageHandle {
  const { root, stage, getState } = options;
  const points = new Map<number, Point>();
  const painter = createCropPainter(root, stage);
  let room: Size = roomOf(stage);
  let gesture: Gesture | null = null;
  let throwing: { velocity: Point; time: number } | null = null;
  /* The angle last drawn: the next one is reached by the shorter way round. */
  let angle = 0;
  /* Asked for and not rendered yet: the next move starts from it, not from the value before. */
  let pending: ImageCrop | null = null;
  /* The same crop before it was rounded to whole pixels. */
  let exact: ImageCrop | null = null;
  /* The crop an angle is turned from, so the angle that comes back brings the crop back. */
  let turning: { from: ImageCrop; last: ImageCrop } | null = null;
  let uncommitted = false;
  let check = 0;
  let wheelTimer: ReturnType<typeof setTimeout> | undefined;

  const value = () => pending ?? getState().crop;
  const current = () => {
    const kept = value();
    const { size } = getState();
    if (exact === null || size === null) return kept;

    return sameCrop(wholeCrop(exact, size), kept) ? exact : kept;
  };
  /** What is drawn when nothing holds the picture: to the pixel, what the file holds. */
  const resting = () => {
    const crop = value();
    const { size } = getState();

    return crop === null || size === null ? crop : drawnCrop(crop, size);
  };
  const isFollowing = () => root.hasAttribute('data-interacting');
  const following = (on: boolean) => root.toggleAttribute('data-interacting', on);

  const drawingOf = (crop: ImageCrop, size: Size): CropDrawing => {
    const view = cropView(crop, size, angle);
    const width = Math.min(room.width, room.height * view.ratio);
    angle = view.rotation;

    return {
      frameX: 0,
      frameY: 0,
      frameWidth: width,
      frameHeight: width / view.ratio,
      x: view.x,
      y: view.y,
      span: view.span,
      rotation: view.rotation,
      flipX: view.flipX ? 180 : 0,
      flipY: view.flipY ? 180 : 0,
    };
  };

  const paint = (crop: ImageCrop | null, travel: CropTravel) => {
    const { size } = getState();
    if (crop === null || size === null) {
      root.removeAttribute('data-ready');
      return;
    }

    const opening = !root.hasAttribute('data-ready');
    painter.show(drawingOf(crop, size), size, opening ? 'place' : travel);
    root.setAttribute('data-ready', '');
  };

  /** Draws a resized frame where the handle left it, before it settles at the center. */
  const paintResize = (crop: ImageCrop, from: Gesture, size: Size) => {
    const before = drawingOf(from.start, size);
    const scale = before.frameWidth / from.start.width;
    painter.show(
      {
        ...drawingOf(crop, size),
        frameX: (crop.x + crop.width / 2 - from.start.x - from.start.width / 2) * scale,
        frameY: (crop.y + crop.height / 2 - from.start.y - from.start.height / 2) * scale,
        frameWidth: crop.width * scale,
        frameHeight: crop.height * scale,
      },
      size,
      'place',
    );
  };

  /** The frame at rest, in the window. A dialog that is still opening may have shrunk the stage. */
  const frameOf = (crop: ImageCrop, size: Size) => {
    const box = stage.getBoundingClientRect();
    const shrunk = stage.offsetWidth === 0 ? 1 : box.width / stage.offsetWidth;
    const { frameHeight, frameWidth } = drawingOf(crop, size);
    const width = frameWidth * shrunk;
    const height = frameHeight * shrunk;

    return {
      left: box.left + (box.width - width) / 2,
      top: box.top + (box.height - height) / 2,
      width,
      height,
    };
  };

  const request = (crop: ImageCrop, reason: CropReason, event: unknown) => {
    const { size } = getState();
    if (size === null) return;

    const whole = wholeCrop(crop, size);
    exact = crop;
    if (sameCrop(whole, value())) return;

    pending = whole;
    uncommitted = true;
    options.onRequest(whole, reason, event);
  };

  const commit = (reason: CropReason, event: unknown) => {
    const crop = value();
    if (!uncommitted || crop === null) return;

    uncommitted = false;
    options.onCommit(crop, reason, event);
  };

  /**
   * A binding that refused the crop renders nothing, so nothing calls
   * `update()`: two frames later the painting goes back to the value it kept.
   */
  const reconcile = () => {
    cancelAnimationFrame(check);
    check = requestAnimationFrame(() => {
      check = requestAnimationFrame(update);
    });
  };

  const change = (next: ImageCrop, move: CropMove) => {
    following(move.follow === true);
    request(next, move.reason, move.event);
    if (move.follow === true) paint(current(), 'follow');
    else paint(resting(), 'settle');
    if (move.follow === true) return;

    commit(move.reason, move.event);
    reconcile();
  };

  const update = () => {
    if (gesture !== null) return;

    pending = null;
    paint(isFollowing() ? current() : resting(), 'settle');
  };

  /** Runs a change against the crop in force, and does nothing while there is none. */
  const withCrop = (run: (crop: ImageCrop, size: Size, rules: CropRules) => void) => {
    const { disabled, rules, size } = getState();
    const crop = current();
    if (!disabled && size !== null && crop !== null) run(crop, size, rules);
  };

  /**
   * The crop on the screen, which a throw, a zoom or an elastic edge may have
   * left short of the value. A finger that lands takes the picture from there.
   */
  const caught = (size: Size, rules: CropRules, crop: ImageCrop): ImageCrop => {
    painter.hold();
    const drawing = painter.shown();
    if (drawing === null) return crop;

    const { span, x, y } = drawingOf(crop, size);
    const same = [drawing.x - x, drawing.y - y, drawing.span - span].every(
      (gap) => Math.abs(gap) < 0.00001,
    );
    if (same) return crop;

    const seen = cropAt(crop, drawing, size);
    const held = fitCrop(seen, size, rules);
    request(held, 'pointer', null);

    return unbent(seen, held);
  };

  const begin = (handle: CropHandle | null) => {
    withCrop((crop, size, rules) => {
      const frame = frameOf(crop, size);
      if (frame.width === 0) return;

      const held = [...points.values()];
      gesture = {
        start: handle === null ? caught(size, rules, resting() ?? crop) : (resting() ?? crop),
        frame,
        middle: middleOf(held),
        spread: spreadOf(held),
        handle,
      };
      throwing = null;
    });
  };

  const drag = (from: Gesture, event: PointerEvent) => {
    withCrop((_, size, rules) => {
      const middle = middleOf([...points.values()]);
      const scale = from.start.width / from.frame.width;
      const by = {
        x: (middle.x - from.middle.x) * scale,
        y: (middle.y - from.middle.y) * scale,
      };
      following(true);

      if (from.handle !== null) {
        const resized = resizeCrop(from.start, from.handle, by, size, rules);
        request(resized, 'pointer', event);
        paintResize(resized, from, size);
        return;
      }

      const raw = pinched(from, middle, spreadOf([...points.values()]));
      const held = fitCrop(raw, size, rules);
      request(held, 'pointer', event);
      paint(bent(raw, held), 'place');
    });
  };

  const end = (event: PointerEvent) => {
    const from = gesture;
    gesture = null;
    if (from === null) return;

    following(false);
    withCrop((crop, size, rules) => {
      const speed = throwing?.velocity ?? { x: 0, y: 0 };
      const thrown = from.handle === null && throwing !== null && Math.hypot(speed.x, speed.y) > 0;
      if (!thrown || event.timeStamp - (throwing?.time ?? 0) >= REST) {
        paint(resting(), 'settle');
        return;
      }

      const scale = -crop.width / from.frame.width;
      const by = { x: speed.x * scale, y: speed.y * scale };
      const start = cropView(crop, size);
      const after = cropView({ ...crop, x: crop.x + by.x, y: crop.y + by.y }, size);
      request(moveCrop(crop, { x: by.x * GLIDE, y: by.y * GLIDE }, size, rules), 'pointer', event);
      painter.release(drawingOf(resting() ?? crop, size), size, {
        x: after.x - start.x,
        y: after.y - start.y,
      });
    });
    commit('pointer', event);
    reconcile();
  };

  const onPointerDown = (event: PointerEvent) => {
    if (getState().disabled || (event.pointerType === 'mouse' && event.button !== 0)) return;
    if (points.size === 2) return;

    points.set(event.pointerId, { x: event.clientX, y: event.clientY });
    stage.setPointerCapture?.(event.pointerId);
    const handle = (event.target as Element | null)?.closest?.('[data-handle]');
    begin(points.size === 1 ? ((handle?.getAttribute('data-handle') ?? null) as CropHandle) : null);
  };

  const onPointerMove = (event: PointerEvent) => {
    const before = points.get(event.pointerId);
    if (before === undefined || gesture === null) return;

    const point = { x: event.clientX, y: event.clientY };
    points.set(event.pointerId, point);
    if (points.size === 1) throwing = thrown(throwing, before, point, event.timeStamp);
    drag(gesture, event);
  };

  const onPointerEnd = (event: PointerEvent) => {
    if (!points.delete(event.pointerId)) return;

    if (points.size > 0) begin(null);
    else end(event);
  };

  const onWheel = (event: WheelEvent) => {
    withCrop((crop, size, rules) => {
      const frame = frameOf(crop, size);
      if (frame.width === 0) return;

      const zoom = cropZoom(crop, size, rules.fit);
      const asked = wheelZoom(zoom, event, getState().zoomStep, stage.clientHeight);
      const spot = {
        x: (event.clientX - frame.left) / frame.width,
        y: (event.clientY - frame.top) / frame.height,
      };
      const next = zoomCrop(crop, asked, size, rules, spot);
      /* Nothing left to zoom: the page takes the wheel. */
      if (sameCrop(wholeCrop(next, size), wholeCrop(crop, size))) return;

      const smooth = event.deltaMode === 0 && Math.abs(event.deltaY) < NOTCH;
      event.preventDefault();
      following(smooth);
      request(next, 'pointer', event);
      paint(current(), smooth ? 'follow' : 'settle');
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => {
        following(false);
        commit('pointer', event);
        update();
      }, WHEEL_END);
    });
  };

  const onDoubleClick = (event: MouseEvent) => {
    if ((event.target as Element | null)?.closest?.('[data-handle]')) return;

    withCrop((crop, size, rules) => {
      const frame = frameOf(crop, size);
      if (frame.width === 0) return;

      const spot = {
        x: (event.clientX - frame.left) / frame.width,
        y: (event.clientY - frame.top) / frame.height,
      };
      const zoom = cropZoom(crop, size, rules.fit) > 1.01 ? 1 : 2;
      change(zoomCrop(crop, zoom, size, rules, spot), { reason: 'pointer', event });
    });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;

    withCrop((crop, size, rules) => {
      const handle = (event.target as Element | null)
        ?.closest?.('[data-handle]')
        ?.getAttribute('data-handle') as CropHandle | undefined;
      const next = keyed(event, crop, handle, size, rules, getState().zoomStep);
      if (next === null) return;

      event.preventDefault();
      change(next, { reason: 'keyboard', event });
    });
  };

  const stopWatching = watchRoom(stage, (next) => {
    room = next;
    if (gesture === null) paint(isFollowing() ? current() : resting(), 'place');
  });
  stage.addEventListener('pointerdown', onPointerDown);
  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerup', onPointerEnd);
  stage.addEventListener('pointercancel', onPointerEnd);
  stage.addEventListener('wheel', onWheel, { passive: false });
  stage.addEventListener('dblclick', onDoubleClick);
  stage.addEventListener('keydown', onKeyDown);

  return {
    update,
    zoomTo: (zoom, move) =>
      withCrop((crop, size, rules) => change(zoomCrop(crop, zoom, size, rules), move)),
    turnTo: (rotation, move) =>
      withCrop((crop, size, rules) => {
        const from = turning !== null && sameCrop(turning.last, crop) ? turning.from : crop;
        const next = turnCrop(from, rotation, size, rules);
        turning = { from, last: wholeCrop(next, size) };
        change(next, move);
      }),
    quarterTurn: (direction, move) =>
      withCrop((crop, size, rules) => change(quarterTurnCrop(crop, direction, size, rules), move)),
    flip: (axis, move) => withCrop((crop, size) => change(flipCrop(crop, axis, size), move)),
    set: (crop, move) => withCrop(() => change(crop, move)),
    release: (move) => {
      following(false);
      commit(move.reason, move.event);
      reconcile();
    },
    destroy: () => {
      cancelAnimationFrame(check);
      clearTimeout(wheelTimer);
      stopWatching();
      painter.destroy();
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerEnd);
      stage.removeEventListener('pointercancel', onPointerEnd);
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('dblclick', onDoubleClick);
      stage.removeEventListener('keydown', onKeyDown);
    },
  };
}

/** The crop a key asks for, or `null` for a key that is not the cropper's. */
function keyed(
  event: KeyboardEvent,
  crop: ImageCrop,
  handle: CropHandle | undefined,
  size: Size,
  rules: CropRules,
  zoomStep: number,
): ImageCrop | null {
  const zoom = cropZoom(crop, size, rules.fit);
  if (event.key === '+' || event.key === '=') return zoomCrop(crop, zoom + zoomStep, size, rules);
  if (event.key === '-') return zoomCrop(crop, zoom - zoomStep, size, rules);
  if (event.key === '0') return zoomCrop(crop, 1, size, rules);

  const share = KEY_SHARE * (event.shiftKey ? 10 : 1);
  const step = Math.max(1, Math.round(Math.max(crop.width, crop.height) * share));
  const by = {
    x: event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0,
    y: event.key === 'ArrowUp' ? -step : event.key === 'ArrowDown' ? step : 0,
  };
  if (by.x === 0 && by.y === 0) return null;
  if (handle === undefined) return moveCrop(crop, by, size, rules);

  return resizeCrop(crop, handle, by, size, rules);
}

/** Where two fingers, or one, took the crop, before any limit. */
function pinched(from: Gesture, middle: Point, spread: number): ImageCrop {
  const { frame, start } = from;
  const width = from.spread > 0 && spread > 0 ? (start.width * from.spread) / spread : start.width;
  const height = (width * start.height) / start.width;

  return {
    ...start,
    x:
      start.x +
      ((from.middle.x - frame.left) / frame.width) * start.width -
      ((middle.x - frame.left) / frame.width) * width,
    y:
      start.y +
      ((from.middle.y - frame.top) / frame.height) * start.height -
      ((middle.y - frame.top) / frame.height) * height,
    width,
    height,
  };
}

/** What is drawn past a limit: the crop held, and a part of the way to the one asked for. */
function bent(raw: ImageCrop, held: ImageCrop): ImageCrop {
  return stretched(raw, held, give);
}

/** The crop that `bent` draws as this one. */
function unbent(seen: ImageCrop, held: ImageCrop): ImageCrop {
  return stretched(seen, held, take);
}

function stretched(
  raw: ImageCrop,
  held: ImageCrop,
  stretch: (distance: number, length: number) => number,
): ImageCrop {
  const width = held.width + stretch(raw.width - held.width, held.width);
  const height = (width * held.height) / held.width;
  const x = held.x + held.width / 2;
  const y = held.y + held.height / 2;

  return {
    ...held,
    x: x + stretch(raw.x + raw.width / 2 - x, held.width) - width / 2,
    y: y + stretch(raw.y + raw.height / 2 - y, held.height) - height / 2,
    width,
    height,
  };
}

function give(distance: number, length: number): number {
  return (distance * GIVE * length) / (length + GIVE * Math.abs(distance));
}

function take(distance: number, length: number): number {
  return (distance * length) / (GIVE * Math.max(length - Math.abs(distance), length / 100));
}

function middleOf(points: readonly Point[]): Point {
  const [a = { x: 0, y: 0 }, b = a] = points;

  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

function spreadOf(points: readonly Point[]): number {
  const [a, b] = points;

  return a === undefined || b === undefined ? 0 : Math.hypot(a.x - b.x, a.y - b.y);
}

/** The speed of the pointer, smoothed over its last moves; `null` while it is slow. */
function thrown(
  before: { velocity: Point; time: number } | null,
  from: Point,
  to: Point,
  time: number,
): { velocity: Point; time: number } {
  const elapsed = Math.max(1, before === null ? 16 : time - before.time);
  const mix = (now: number, last: number | undefined) =>
    last === undefined ? now : now * 0.6 + last * 0.4;
  const velocity = {
    x: mix((to.x - from.x) / elapsed, before?.velocity.x),
    y: mix((to.y - from.y) / elapsed, before?.velocity.y),
  };
  const slow = Math.hypot(velocity.x, velocity.y) < GLIDE_FROM;

  return { velocity: slow ? { x: 0, y: 0 } : velocity, time };
}

/** The content box of the stage. */
function roomOf(stage: HTMLElement): Size {
  const style = stage.ownerDocument.defaultView?.getComputedStyle(stage);
  const padding = (side: string) => Number.parseFloat(style?.getPropertyValue(side) ?? '') || 0;

  return {
    width: Math.max(0, stage.clientWidth - padding('padding-left') - padding('padding-right')),
    height: Math.max(0, stage.clientHeight - padding('padding-top') - padding('padding-bottom')),
  };
}

function watchRoom(stage: HTMLElement, onRoom: (room: Size) => void): () => void {
  if (typeof ResizeObserver === 'undefined') return () => {};

  const observer = new ResizeObserver(([entry]) => {
    if (entry !== undefined) onRoom(entry.contentRect);
  });
  observer.observe(stage);

  return () => {
    observer.disconnect();
  };
}
