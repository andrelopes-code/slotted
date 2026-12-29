/** The scale of an angle, dragged under a needle that stands still. */

import { clamp, roundTo } from '../measure';

export interface CropRulerOptions {
  /** The element that takes the drag. */
  readonly ruler: HTMLElement;
  /** The scale it moves, ninety degrees long. */
  readonly scale: HTMLElement;
  readonly getAngle: () => number;
  readonly isDisabled: () => boolean;
  readonly onAngle: (angle: number, event: PointerEvent) => void;
  readonly onRelease: (event: PointerEvent) => void;
}

/** The furthest the ruler leans a picture, each way. */
export const RULER_REACH = 45;
/**
 * The level holds the needle for this many degrees of the drag on each side.
 * The drag goes through them without turning the picture, so the picture
 * never jumps on its way in or out.
 */
const LEVEL = 0.8;

/** Turns a drag of the straighten ruler into angles, and returns what stops it. */
export function createCropRuler(options: CropRulerOptions): () => void {
  const { ruler, scale } = options;
  let press: { id: number; x: number; angle: number; degree: number } | null = null;

  const onPointerDown = (event: PointerEvent) => {
    if (press !== null || options.isDisabled()) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    const degree = scale.getBoundingClientRect().width / (RULER_REACH * 2);
    if (degree === 0) return;

    press = { id: event.pointerId, x: event.clientX, angle: beside(options.getAngle()), degree };
    ruler.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (press?.id !== event.pointerId) return;

    const asked = press.angle - (event.clientX - press.x) / press.degree;
    const angle = Math.sign(asked) * Math.max(0, Math.abs(asked) - LEVEL);
    options.onAngle(roundTo(clamp(angle, -RULER_REACH, RULER_REACH), 2), event);
  };

  const onPointerEnd = (event: PointerEvent) => {
    if (press?.id !== event.pointerId) return;

    press = null;
    options.onRelease(event);
  };

  ruler.addEventListener('pointerdown', onPointerDown);
  ruler.addEventListener('pointermove', onPointerMove);
  ruler.addEventListener('pointerup', onPointerEnd);
  ruler.addEventListener('pointercancel', onPointerEnd);

  return () => {
    ruler.removeEventListener('pointerdown', onPointerDown);
    ruler.removeEventListener('pointermove', onPointerMove);
    ruler.removeEventListener('pointerup', onPointerEnd);
    ruler.removeEventListener('pointercancel', onPointerEnd);
  };
}

/** Where an angle stands on a drag that spends `LEVEL` degrees on each side of the level. */
function beside(angle: number): number {
  return angle + Math.sign(angle) * LEVEL;
}
