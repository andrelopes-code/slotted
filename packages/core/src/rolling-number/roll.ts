import { parseDuration } from '../dashboard-grid/flip';
import { rollTarget, rollTrend, STRIP_CELLS } from './rolling-number';
import type { RollingTrend } from './rolling-number';

/**
 * Rolls the digit columns a binding drew under `root` from the digits they
 * showed to the ones they rest on now.
 *
 * A column is `[data-part="digit"][data-key][data-digit]` holding a
 * `[data-part="strip"]`; its stylesheet rests the strip on `data-digit`. A
 * column whose digit did not change stays still; a column new to the number
 * rolls up from 0. A change that arrives during a roll starts from where the
 * strip stands on screen. The timing is the theme's `--slotted-duration-long`
 * and `--slotted-easing-standard`; a duration of 1ms or less, which the theme
 * resolves under reduced motion, and a platform without Web Animations move in
 * one step.
 */
export interface Roller {
  /**
   * Called after the binding drew `value`. The first call, and a call with
   * `animated` off, only record the digits.
   */
  update(value: number, trend: RollingTrend, animated?: boolean): void;
  /** Stops every roll where it stands. */
  stop(): void;
}

/** Rolls the digits of a number from the value shown before to the new one. */
export function createRoller(root: Element): Roller {
  const shown = new Map<string, number>();
  const running = new Map<Element, Animation>();
  let previous: number | undefined;

  function stop() {
    for (const animation of running.values()) animation.cancel();
    running.clear();
  }

  function update(value: number, trend: RollingTrend, animated = true) {
    const direction =
      previous === undefined || !animated ? null : rollTrend(previous, value, trend);

    if (!animated) stop();
    const timing = timingOf(root);
    const columns = [...root.querySelectorAll<HTMLElement>('[data-part="digit"]')];

    previous = value;

    for (const [strip, animation] of running) {
      if (!strip.isConnected) {
        animation.cancel();
        running.delete(strip);
      }
    }

    for (const column of columns) {
      const key = column.dataset['key'] ?? '';
      const digit = Number(column.dataset['digit']);
      const strip = column.querySelector<HTMLElement>('[data-part="strip"]');
      const before = shown.get(key);

      shown.set(key, digit);

      if (strip === null || direction === null || timing === null) continue;
      if (before === digit && !running.has(strip)) continue;

      const at = running.has(strip) ? cellOf(strip) : (before ?? 0);
      const { from, to } = rollTarget(at, digit, before === undefined ? 'up' : direction);

      if (from === to && !running.has(strip)) continue;

      running.get(strip)?.cancel();

      const animation = strip.animate(
        [{ transform: shift(from) }, { transform: shift(to) }],
        timing,
      );

      running.set(strip, animation);
      animation.onfinish = () => running.delete(strip);
    }
  }

  return { update, stop };
}

function timingOf(root: Element): KeyframeAnimationOptions | null {
  const style = root.ownerDocument.defaultView?.getComputedStyle(root);
  const duration = parseDuration(style?.getPropertyValue('--slotted-duration-long') ?? '');
  const easing = style?.getPropertyValue('--slotted-easing-standard').trim() || 'ease';

  if (duration <= 1 || typeof root.animate !== 'function') return null;

  return { duration, easing };
}

function shift(cell: number): string {
  return `translateY(${(-cell * 100) / STRIP_CELLS}%)`;
}

/** The cell a strip stands on, read from its transform on screen. */
function cellOf(strip: HTMLElement): number {
  const transform = getComputedStyle(strip).transform;
  const values = /matrix\(([^)]+)\)/.exec(transform)?.[1]?.split(',').map(Number) ?? [];
  const offset = values[5] ?? 0;
  const cell = strip.offsetHeight / STRIP_CELLS;

  return cell > 0 ? Math.max(0, -offset / cell) : 0;
}
