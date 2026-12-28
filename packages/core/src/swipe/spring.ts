/** How fast the spring answers: from a standstill it is 99% of the way at half of its duration. */
const STIFFNESS = 9;
/** Samples of the curve. At 60 frames a second, 700 milliseconds hold 42 of them. */
const SAMPLES = 40;
/** A little under critical: it arrives with the speed of a thing let go, and passes its end once. */
const DAMPING = 0.86;

export interface SpringOptions {
  /**
   * The speed the movement starts at: 1 crosses the whole distance in the whole
   * duration. Negative, it starts by going the other way.
   */
  readonly speed: number;
  /** Whether it may pass its end before it rests there. */
  readonly overshoot: boolean;
}

/**
 * The easing of a movement that goes on from the hand that let it go. A fixed
 * curve starts at a speed of its own, so what a finger threw stops for a frame
 * and starts again; this one starts at the speed it was thrown with.
 */
export function springEasing({ speed, overshoot }: SpringOptions): string {
  const from = Math.max(-STIFFNESS / 2, Math.min(speed, STIFFNESS * 1.1));
  const points = Array.from({ length: SAMPLES + 1 }, (_, index) => {
    const place = index === SAMPLES ? 1 : springAt(index / SAMPLES, from);

    return Math.round((overshoot ? place : Math.min(1, place)) * 10_000) / 10_000;
  });

  return `linear(${points.join(', ')})`;
}

/** Where the spring stands at a share of its duration, from 0 to 1 and a little past it. */
function springAt(time: number, speed: number): number {
  const decay = DAMPING * STIFFNESS;
  const swing = STIFFNESS * Math.sqrt(1 - DAMPING ** 2);
  const wave = Math.cos(swing * time) + ((decay - speed) / swing) * Math.sin(swing * time);

  return 1 - wave * Math.exp(-decay * time);
}
