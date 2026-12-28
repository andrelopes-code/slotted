import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { observeScrollDirection, SCROLL_DIRECTION_THRESHOLD } from './scroll-direction';
import type { ScrollMotion } from './scroll-direction';

describe('observeScrollDirection', () => {
  let scroller: HTMLElement;
  let clock: number;

  beforeEach(() => {
    clock = 0;
    vi.spyOn(performance, 'now').mockImplementation(() => clock);
    scroller = document.createElement('div');
    Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 2000 });
    Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: 500 });
    document.body.append(scroller);
  });

  afterEach(() => {
    scroller.remove();
    vi.restoreAllMocks();
  });

  it('names no direction until the scroll has moved past the threshold', () => {
    const motions: ScrollMotion[] = [];
    observeScrollDirection(scroller, (motion) => motions.push(motion));

    scrollTo(SCROLL_DIRECTION_THRESHOLD);
    scrollTo(SCROLL_DIRECTION_THRESHOLD + 6);

    expect(motions.map((motion) => motion.direction)).toEqual([null, 'down']);
    expect(motions.at(-1)).toMatchObject({ top: 10, delta: 6, travel: 10 });
  });

  it('turns only once the way back exceeds the threshold, and counts travel from the turn', () => {
    const motions: ScrollMotion[] = [];
    observeScrollDirection(scroller, (motion) => motions.push(motion));

    scrollTo(300);
    scrollTo(297);
    scrollTo(280);
    scrollTo(250);

    expect(motions.map((motion) => motion.direction)).toEqual(['down', 'down', 'up', 'up']);
    expect(motions.at(-1)?.travel).toBe(50);
  });

  it('clamps a rubber band past either edge, so an overscroll reads as no movement', () => {
    const motions: ScrollMotion[] = [];
    observeScrollDirection(scroller, (motion) => motions.push(motion));

    scrollTo(1500);
    scrollTo(1560);
    scrollTo(-40);

    expect(motions.map((motion) => motion.top)).toEqual([1500, 0]);
  });

  it('reports the speed of the last step in pixels per millisecond', () => {
    const motions: ScrollMotion[] = [];
    observeScrollDirection(scroller, (motion) => motions.push(motion));

    clock = 10;
    scrollTo(100);
    clock = 30;
    scrollTo(140);

    expect(motions.at(-1)?.velocity).toBe(2);
  });

  it('gives every observer of one scroller the same reading, and stops listening after the last leaves', () => {
    const first: ScrollMotion[] = [];
    const second: ScrollMotion[] = [];
    const remove = vi.spyOn(scroller, 'removeEventListener');
    const stopFirst = observeScrollDirection(scroller, (motion) => first.push(motion));
    scrollTo(100);
    const stopSecond = observeScrollDirection(scroller, (motion) => second.push(motion));

    scrollTo(90);
    stopFirst();
    scrollTo(60);

    expect(first.map((motion) => motion.direction)).toEqual(['down', 'up']);
    expect(second.map((motion) => motion.direction)).toEqual(['up', 'up']);
    expect(remove).not.toHaveBeenCalled();
    stopSecond();
    expect(remove).toHaveBeenCalledWith('scroll', expect.any(Function));
  });

  function scrollTo(top: number) {
    scroller.scrollTop = top;
    Object.defineProperty(scroller, 'scrollTop', {
      configurable: true,
      value: top,
      writable: true,
    });
    scroller.dispatchEvent(new Event('scroll'));
  }
});
