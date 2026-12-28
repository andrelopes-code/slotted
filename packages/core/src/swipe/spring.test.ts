import { describe, expect, it } from 'vitest';

import { springEasing } from './spring';

describe('springEasing', () => {
  it('starts and ends where the movement does', () => {
    const points = samples({ speed: 0, overshoot: true });

    expect(points[0]).toBe(0);
    expect(points.at(-1)).toBe(1);
  });

  it('goes on at the speed of the hand', () => {
    const still = samples({ speed: 0, overshoot: true });
    const thrown = samples({ speed: 9, overshoot: true });

    expect(thrown[1]).toBeGreaterThan(still[1]! * 3);
    expect(thrown[1]! * 40).toBeCloseTo(8, 0);
  });

  it('passes its end only when it may', () => {
    expect(Math.max(...samples({ speed: 12, overshoot: true }))).toBeGreaterThan(1);
    expect(Math.max(...samples({ speed: 90, overshoot: false }))).toBe(1);
  });

  it('has landed at six tenths of its duration when it may not pass its end', () => {
    expect(Math.min(...samples({ speed: 0, overshoot: false }).slice(24))).toBe(1);
  });

  it('starts the other way when it is let go against its end', () => {
    expect(samples({ speed: -4, overshoot: true })[1]).toBeLessThan(0);
  });
});

function samples(options: Parameters<typeof springEasing>[0]): number[] {
  return springEasing(options).slice('linear('.length, -1).split(',').map(Number);
}
