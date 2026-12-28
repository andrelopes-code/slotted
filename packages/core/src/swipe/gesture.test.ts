import { describe, expect, it } from 'vitest';

import { claimSwipe, swipeAxis, swipeClaimed, swipeHeld, swipeSpeed } from './gesture';

describe('the arithmetic of a swipe', () => {
  it('decides its axis after ten pixels, horizontal under thirty degrees', () => {
    expect(swipeAxis(6, 6)).toBe('pending');
    expect(swipeAxis(-12, 4)).toBe('horizontal');
    expect(swipeAxis(12, 8)).toBe('vertical');
    expect(swipeAxis(10, 10)).toBe('vertical');
  });

  it('measures the speed over the last hundred milliseconds', () => {
    const samples = [
      { time: 0, x: 300 },
      { time: 100, x: 280 },
      { time: 150, x: 260 },
      { time: 200, x: 230 },
    ];

    expect(swipeSpeed(samples, 200)).toBe(-0.5);
    expect(swipeSpeed(samples, 400)).toBe(0);
  });

  it('leaves a move to the content that owns it', () => {
    document.body.innerHTML =
      '<div id="surface"><input id="field"><p id="text">Order</p><i data-ui="slider"></i></div>';
    const surface = document.querySelector<HTMLElement>('#surface')!;

    expect(swipeHeld(document.querySelector('#field'), surface, -20)).toBe(true);
    expect(swipeHeld(document.querySelector('[data-ui="slider"]'), surface, -20)).toBe(true);
    expect(swipeHeld(document.querySelector('#text'), surface, -20)).toBe(false);
  });

  it('knows a move another surface took', () => {
    const move = new Event('pointermove');
    expect(swipeClaimed(move)).toBe(false);

    claimSwipe(move);

    expect(swipeClaimed(move)).toBe(true);
  });
});
