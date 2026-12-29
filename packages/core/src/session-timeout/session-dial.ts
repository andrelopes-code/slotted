/**
 * The dial of the warning: sixty ticks, one per second of a minute's face,
 * on a 144-unit square. The ticks still on are the share of the warning left,
 * ending at twelve o'clock, so the dial empties clockwise from the top; the
 * first tick on is the hand, drawn longer.
 */

export interface SessionDialTick {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
  /** Every fifth tick, drawn heavier. */
  readonly major: boolean;
  readonly on: boolean;
  /** The next tick to go out. */
  readonly head: boolean;
}

/** The side of the session countdown dial, in the units of its drawing: 144. */
export const SESSION_DIAL_SIZE = 144;
/** How many ticks the session countdown dial has: 60. */
export const SESSION_DIAL_TICKS = 60;

const CENTRE = SESSION_DIAL_SIZE / 2;
const OUTER = 66;

/** The ticks for a share left between 0 and 1. */
export function sessionDialTicks(fraction: number): SessionDialTick[] {
  const share = Math.min(1, Math.max(0, fraction));
  const lit = Math.ceil(share * SESSION_DIAL_TICKS);
  const first = SESSION_DIAL_TICKS - lit;

  return Array.from({ length: SESSION_DIAL_TICKS }, (_, index) => {
    const angle = ((index * 360) / SESSION_DIAL_TICKS - 90) * (Math.PI / 180);
    const major = index % 5 === 0;
    const head = lit > 0 && index === first;
    const inner = OUTER - (head ? 13 : major ? 10 : 6);
    const at = (radius: number, trig: (value: number) => number) =>
      Math.round((CENTRE + radius * trig(angle)) * 100) / 100;

    return {
      x1: at(OUTER, Math.cos),
      y1: at(OUTER, Math.sin),
      x2: at(inner, Math.cos),
      y2: at(inner, Math.sin),
      major,
      on: index >= first,
      head,
    };
  });
}

/** The last 10 seconds of a warning are in the danger tone. */
export const SESSION_DANGER_AT = 10_000;

/**
 * When the warning tone starts, in milliseconds before the end: with 30% of
 * the warning left, and never later than 15 seconds before the end, so a
 * short warning still passes through it before the danger tone.
 */
export function sessionWarnAt(warnsAt: number, endsAt: number): number {
  return Math.max((endsAt - warnsAt) * 0.3, 15_000);
}
