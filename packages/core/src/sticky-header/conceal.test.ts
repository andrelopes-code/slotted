import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { createConceal, SCROLL_IDLE, SHIFT_PROPERTY, SLIDE_DURATION_PROPERTY } from './conceal';
import type { ConcealOptions } from './conceal';

describe('createConceal', () => {
  let scroller: HTMLElement;
  let root: HTMLElement;
  let button: HTMLButtonElement;
  let enabled: boolean;
  let stuck: boolean;
  let travel: () => number;

  beforeEach(() => {
    vi.useFakeTimers();
    enabled = true;
    stuck = true;
    travel = () => scroller.scrollTop;
    scroller = document.createElement('div');
    Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 5000 });
    Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: 600 });
    root = document.createElement('header');
    button = document.createElement('button');
    root.append(button);
    scroller.append(root);
    document.body.append(scroller);
  });

  afterEach(() => {
    scroller.remove();
    vi.useRealTimers();
  });

  it('slides the stuck header up pixel for pixel, and says so once it is out whole', () => {
    const onMoved = vi.fn();
    const handle = conceal({ onMoved });

    scrollTo(20);
    scrollTo(50);

    expect(shift()).toBe('50px');
    /* The slide's duration alone: an area that opened in place still leaves with its own. */
    expect(slideDuration()).toBe('0s');
    expect(root.style.transitionProperty).toBe('');
    expect(handle.concealed()).toBe(false);
    expect(onMoved).toHaveBeenCalledTimes(2);

    scrollTo(400);

    expect(shift()).toBe('100px');
    expect(handle.concealed()).toBe(true);

    scrollTo(370);

    expect(shift()).toBe('70px');
    expect(handle.concealed()).toBe(false);
    expect(onMoved).toHaveBeenCalledTimes(4);
    handle.destroy();
  });

  /** Between two pixels of the screen the words of the header are drawn blurred. */
  it('stands on a whole pixel of the screen, and loses none of the scroll to it', () => {
    vi.stubGlobal('devicePixelRatio', 2.625);
    const handle = conceal();

    for (let step = 1; step <= 30; step += 1) {
      scrollTo(step * 1.3);
      const drawn = Number.parseFloat(shift()) * 2.625;
      expect(Math.abs(drawn - Math.round(drawn))).toBeLessThan(0.001);
    }

    expect(Math.abs(Number.parseFloat(shift()) - 39)).toBeLessThanOrEqual(0.5 / 2.625 + 0.001);
    handle.destroy();
    vi.unstubAllGlobals();
  });

  it('does not slide a header that has not stuck yet', () => {
    stuck = false;
    const handle = conceal();

    scrollTo(60);

    expect(shift()).toBe('');
    handle.destroy();
  });

  it('settles a header left half-way on the nearer end once the scroll rests', () => {
    const handle = conceal();
    scrollTo(30);

    vi.advanceTimersByTime(SCROLL_IDLE);

    expect(shift()).toBe('');
    expect(slideDuration()).toBe('');

    scrollTo(100);
    vi.advanceTimersByTime(SCROLL_IDLE);

    expect(shift()).toBe('100px');
    expect(handle.concealed()).toBe(true);
    handle.destroy();
  });

  /**
   * The room the header takes in the flow is still in the scrollport near the
   * top: settled out there, it left an empty band over the first rows.
   */
  it('settles back while its own room in the flow is still in the scrollport', () => {
    const handle = conceal();
    scrollTo(80);

    vi.advanceTimersByTime(SCROLL_IDLE);

    expect(shift()).toBe('');
    expect(handle.concealed()).toBe(false);
    handle.destroy();
  });

  it('never slides further than the scroll has gone since the header held', () => {
    /* A header with an area holds only once the area has passed. */
    travel = () => scroller.scrollTop - 62;
    const handle = conceal();

    scrollTo(100);

    expect(shift()).toBe('38px');
    handle.destroy();
  });

  /**
   * A press on a tab or on the toggle leaves the focus there. Holding the
   * header for it kept it on screen for the rest of the scroll.
   */
  it('holds for a focus the reader sees, and not for the one a press leaves', () => {
    const handle = conceal();
    const matches = vi.spyOn(button, 'matches').mockReturnValue(true);
    button.focus();

    scrollTo(300);

    expect(shift()).toBe('');

    matches.mockReturnValue(false);
    scrollTo(600);

    expect(shift()).toBe('100px');
    handle.destroy();
  });

  it('comes back whole when focus moves into it, when disabled, and at the top', () => {
    const handle = conceal();
    scrollTo(300);

    button.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));

    expect(shift()).toBe('');

    scrollTo(500);
    enabled = false;
    scrollTo(600);

    expect(shift()).toBe('');

    enabled = true;
    scrollTo(900);
    scrollTo(0);

    expect(shift()).toBe('');
    expect(handle.concealed()).toBe(false);
    handle.destroy();
  });

  /**
   * An area folded or opened above the reader moves the scroll by its height.
   * Read as a scroll down, it slid the header out while its area was opening.
   */
  it('does not slide for a scroll the engine made, and goes on with the next one', () => {
    const handle = conceal();
    scrollTo(300);
    scrollTo(240);
    expect(shift()).toBe('40px');

    handle.moved(62);
    scrollTo(302);
    expect(shift()).toBe('40px');

    scrollTo(312);
    expect(shift()).toBe('50px');
    handle.destroy();
  });

  it('gives the root its style back when destroyed', () => {
    const handle = conceal();
    scrollTo(300);

    handle.destroy();

    expect(shift()).toBe('');
    expect(slideDuration()).toBe('');
  });

  function conceal(overrides: Partial<ConcealOptions> = {}) {
    return createConceal({
      root,
      scroller,
      enabled: () => enabled,
      stuck: () => stuck,
      extent: () => 100,
      travel,
      onMoved: () => {},
      ...overrides,
    });
  }

  function scrollTo(top: number) {
    Object.defineProperty(scroller, 'scrollTop', {
      configurable: true,
      value: top,
      writable: true,
    });
    scroller.dispatchEvent(new Event('scroll'));
  }

  function slideDuration() {
    return root.style.getPropertyValue(SLIDE_DURATION_PROPERTY);
  }

  function shift() {
    return root.style.getPropertyValue(SHIFT_PROPERTY);
  }
});
