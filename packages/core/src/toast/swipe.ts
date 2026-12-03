/**
 * The gesture that puts a message away: a finger, or a pointer, carries it off
 * the edge it sits at.
 *
 * Both bindings attach the same handle to their own `li`, which is why it
 * lives here: the rules are about a hand, not about a framework. The handle
 * writes the distance on the element itself, as custom properties the
 * stylesheet reads, so a drag draws at the pointer's rate without asking the
 * framework to render a message sixty times a second.
 *
 * ── What the hand can do ─────────────────────────────────────────────────
 *
 * The first eight pixels decide the axis, and the message moves on that axis
 * alone: a swipe that drifts does not wobble. On the axis, a direction the
 * message may leave by follows the finger one to one, and the other one gives
 * a little and stops — the rubber band every platform draws, which says *not
 * this way* without saying it in words.
 *
 * A message leaves toward the edge its region sits at. On a phone the region
 * spans the screen, and both sides are edges: the swipe the Material snackbar
 * answers to. A message at the centre of a larger screen has two sides as well.
 *
 * ── The release ──────────────────────────────────────────────────────────
 *
 * Far enough, or fast enough. A flick past `SHEET_FLING_PX_PER_S` leaves from
 * any distance, as a sheet does; a slow drag leaves past the threshold, unless
 * the hand was throwing it back. A message that leaves goes on in the
 * direction and at the speed it was released with, off the screen, and fades
 * as it goes. One that does not springs back.
 */

import {
  addExtentSample,
  extentVelocity,
  SHEET_DRAG_SLOP_PX,
  SHEET_FLING_PX_PER_S,
} from '../extent/extent';
import type { ExtentSample } from '../extent/extent';
import { SHEET_QUERY } from '../extent/sheet-query';

/** A direction on one physical axis: toward the start of it, or its end. */
export type SwipeSign = -1 | 1;

export interface SwipeDirections {
  readonly x: readonly SwipeSign[];
  readonly y: readonly SwipeSign[];
}

export interface ToastSwipeOptions {
  /** Whether a press starts a swipe. Read on every press. */
  enabled: () => boolean;
  /** The region's placement, `bottom-end` and the rest. Read on every press. */
  placement: () => string;
  /** The distance, in pixels, past which a slow release dismisses. */
  threshold: () => number;
  /** The release dismissed the message. The binding asks its store. */
  onDismiss: () => void;
}

/** How far a direction the message cannot leave by gives before it stops. */
export const TOAST_SWIPE_RESISTANCE_PX = 24;

/** The fastest a message leaves at, and the slowest, once released. */
const EXIT_MIN_MS = 120;
const EXIT_MAX_MS = 280;
/** A release slower than this still leaves at this speed, in pixels per second. */
const EXIT_FLOOR_PX_PER_S = 1200;

/** What a press reaches without starting a swipe: the control is what it came for. */
const CONTROLS = 'button, a, input, select, textarea, [contenteditable="true"]';

/**
 * The directions a message may leave by. `phone` is the sheet query: the
 * region spans the screen there, so both inline sides are edges.
 */
export function swipeDirections(placement: string, rtl: boolean, phone: boolean): SwipeDirections {
  const y: SwipeSign[] = placement.startsWith('top') ? [-1] : [1];
  const end: SwipeSign = rtl ? -1 : 1;
  const start: SwipeSign = rtl ? 1 : -1;

  if (phone || !placement.includes('-')) return { x: [-1, 1], y };
  if (placement.endsWith('-end')) return { x: [end], y };

  return { x: [start], y };
}

/** The distance drawn for a hand's distance: whole where allowed, damped where not. */
export function resist(distance: number, allowed: readonly SwipeSign[]): number {
  const sign: SwipeSign = distance < 0 ? -1 : 1;
  if (distance === 0 || allowed.includes(sign)) return distance;

  const k = TOAST_SWIPE_RESISTANCE_PX;

  return sign * k * (1 - 1 / (1 + Math.abs(distance) / k));
}

/**
 * The direction a release dismisses toward, or `0` when it springs back.
 * `velocity` is in pixels per second, signed as `distance` is.
 */
export function releaseDirection(
  distance: number,
  velocity: number,
  allowed: readonly SwipeSign[],
  threshold: number,
): SwipeSign | 0 {
  for (const sign of allowed) {
    const moved = distance * sign;
    const speed = velocity * sign;
    const flung = speed >= SHEET_FLING_PX_PER_S && moved > 0;
    const far = moved >= threshold && speed > -SHEET_FLING_PX_PER_S;
    if (flung || far) return sign;
  }

  return 0;
}

interface Press {
  readonly id: number;
  readonly touch: boolean;
  readonly x: number;
  readonly y: number;
  readonly directions: SwipeDirections;
  axis: 'x' | 'y' | null;
  /** The element's box when the axis was decided, before it moved. */
  box: DOMRect | null;
  distance: number;
  samples: ExtentSample[];
}

/** Attaches the gesture to one message. Returns the function that detaches it. */
export function attachToastSwipe(element: HTMLElement, options: ToastSwipeOptions): () => void {
  const view = element.ownerDocument.defaultView;
  let press: Press | null = null;

  const down = (event: PointerEvent) => {
    if (!options.enabled() || event.button !== 0 || press !== null) return;
    if (event.target instanceof Element && event.target.closest(CONTROLS) !== null) return;

    const rtl = view?.getComputedStyle(element).direction === 'rtl';
    const phone = view?.matchMedia?.(SHEET_QUERY).matches ?? false;
    press = {
      id: event.pointerId,
      touch: event.pointerType !== 'mouse',
      x: event.clientX,
      y: event.clientY,
      directions: swipeDirections(options.placement(), rtl, phone),
      axis: null,
      box: null,
      distance: 0,
      samples: [],
    };
    element.removeAttribute('data-swiped');
    element.setPointerCapture?.(event.pointerId);
  };

  const move = (event: PointerEvent) => {
    if (press === null || press.id !== event.pointerId) return;

    const dx = event.clientX - press.x;
    const dy = event.clientY - press.y;
    if (press.axis === null) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < SHEET_DRAG_SLOP_PX) return;
      press.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      press.box = element.getBoundingClientRect();
      element.setAttribute('data-dragging', '');
    }

    const hand = press.axis === 'x' ? dx : dy;
    press.distance = resist(hand, press.directions[press.axis]);
    press.samples = addExtentSample(press.samples, { fraction: hand, at: event.timeStamp });
    draw(press.axis, press.distance, press.box);
  };

  const up = (event: PointerEvent) => {
    if (press === null || press.id !== event.pointerId) return;

    const ended = press;
    press = null;
    if (element.hasPointerCapture?.(event.pointerId))
      element.releasePointerCapture(event.pointerId);

    if (ended.axis === null) {
      tapped(ended, event);
      return;
    }

    /* `extentVelocity` is unit-free: the samples carry pixels, so it answers pixels per second. */
    const velocity = extentVelocity(ended.samples, event.timeStamp);
    /* A cancelled press was taken by the browser, not released: it springs back. */
    const sign =
      event.type === 'pointerup'
        ? releaseDirection(
            ended.distance,
            velocity,
            ended.directions[ended.axis],
            options.threshold(),
          )
        : 0;
    element.removeAttribute('data-dragging');

    if (sign === 0) {
      clear();
      return;
    }

    leave(ended, sign, velocity);
    options.onDismiss();
    retractIfKept();
  };

  /**
   * A queue the page owns may refuse the dismissal, or not have answered it
   * yet. A message still open two frames after it was thrown was kept, and
   * comes back rather than staying off the screen. Both bindings write
   * `data-open` on a message that is open.
   */
  function retractIfKept() {
    if (view === null) return;
    view.requestAnimationFrame(() => {
      view.requestAnimationFrame(() => {
        if (!element.isConnected || !element.hasAttribute('data-open')) return;
        element.removeAttribute('data-swiped');
        element.style.removeProperty('--slotted-toast-swipe-duration');
        clear();
      });
    });
  }

  /**
   * A press that never moved. A finger does not focus what it touches the way
   * a mouse does, and focus is what opens a pile and holds its clock, so the
   * message is focused for it: a tap on a closed pile opens it.
   */
  function tapped(ended: Press, event: PointerEvent) {
    if (!ended.touch || event.type !== 'pointerup') return;
    if (element.contains(element.ownerDocument.activeElement)) return;
    element.focus({ preventScroll: true });
  }

  /** Off the screen in the direction of the release, at the speed it had. */
  function leave(ended: Press, sign: SwipeSign, velocity: number) {
    const axis = ended.axis ?? 'y';
    const box = ended.box ?? element.getBoundingClientRect();
    const width = view?.innerWidth ?? box.right;
    const height = view?.innerHeight ?? box.bottom;
    const room =
      axis === 'x'
        ? sign > 0
          ? width - box.left
          : box.right
        : sign > 0
          ? height - box.top
          : box.bottom;
    const remaining = Math.max(0, room - ended.distance * sign);
    const speed = Math.max(Math.abs(velocity), EXIT_FLOOR_PX_PER_S);
    const duration = Math.min(EXIT_MAX_MS, Math.max(EXIT_MIN_MS, (remaining / speed) * 1000));

    element.style.setProperty(
      '--slotted-toast-swipe-duration',
      `${String(Math.round(duration))}ms`,
    );
    element.setAttribute('data-swiped', '');
    draw(axis, sign * room, box);
  }

  function draw(axis: 'x' | 'y', distance: number, box: DOMRect | null) {
    const size = (axis === 'x' ? box?.width : box?.height) ?? 0;
    const progress = size > 0 ? Math.min(1, Math.abs(distance) / size) : 0;
    element.style.setProperty(
      '--slotted-toast-swipe-x',
      `${String(axis === 'x' ? distance : 0)}px`,
    );
    element.style.setProperty(
      '--slotted-toast-swipe-y',
      `${String(axis === 'y' ? distance : 0)}px`,
    );
    element.style.setProperty('--slotted-toast-swipe-progress', String(progress));
  }

  function clear() {
    element.style.removeProperty('--slotted-toast-swipe-x');
    element.style.removeProperty('--slotted-toast-swipe-y');
    element.style.removeProperty('--slotted-toast-swipe-progress');
  }

  element.addEventListener('pointerdown', down);
  element.addEventListener('pointermove', move);
  element.addEventListener('pointerup', up);
  element.addEventListener('pointercancel', up);
  /* A capture taken away with no release, by the page or the browser, ends the
     press where it stands; after a release the press is already over. */
  element.addEventListener('lostpointercapture', up);

  return () => {
    element.removeEventListener('pointerdown', down);
    element.removeEventListener('pointermove', move);
    element.removeEventListener('pointerup', up);
    element.removeEventListener('pointercancel', up);
    element.removeEventListener('lostpointercapture', up);
  };
}
