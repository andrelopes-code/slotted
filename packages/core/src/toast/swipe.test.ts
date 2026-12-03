import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { attachToastSwipe, releaseDirection, resist, swipeDirections } from './swipe';

describe('swipeDirections', () => {
  it('leaves toward the block edge and the inline edge the region sits at', () => {
    expect(swipeDirections('bottom-end', false, false)).toEqual({ x: [1], y: [1] });
    expect(swipeDirections('top-start', false, false)).toEqual({ x: [-1], y: [-1] });
  });

  it('mirrors the inline edge in a right-to-left page', () => {
    expect(swipeDirections('bottom-end', true, false)).toEqual({ x: [-1], y: [1] });
  });

  it('leaves by either side when centred or on a phone', () => {
    expect(swipeDirections('bottom', false, false)).toEqual({ x: [-1, 1], y: [1] });
    expect(swipeDirections('top-end', false, true)).toEqual({ x: [-1, 1], y: [-1] });
  });
});

describe('resist', () => {
  it('follows the hand where the message may leave', () => {
    expect(resist(60, [1])).toBe(60);
  });

  it('gives a little, and never past the resistance, where it may not', () => {
    const near = resist(-8, [1]);
    const far = resist(-400, [1]);

    expect(near).toBeLessThan(0);
    expect(Math.abs(near)).toBeLessThan(8);
    expect(far).toBeGreaterThan(-24);
  });
});

describe('releaseDirection', () => {
  it('dismisses a slow release past the threshold', () => {
    expect(releaseDirection(50, 0, [1], 48)).toBe(1);
  });

  it('springs back short of the threshold, unless flung', () => {
    expect(releaseDirection(30, 100, [1], 48)).toBe(0);
    expect(releaseDirection(20, 900, [1], 48)).toBe(1);
  });

  it('springs back when the hand was throwing it back', () => {
    expect(releaseDirection(60, -900, [1], 48)).toBe(0);
  });

  it('takes the side the release was going, when both are edges', () => {
    expect(releaseDirection(-20, -900, [-1, 1], 48)).toBe(-1);
  });
});

/**
 * jsdom lays nothing out: the message is given a box near the bottom of the
 * window. Pointer events are dispatched as the events jsdom has, with the fields
 * the handle reads written on them.
 */
describe('attachToastSwipe', () => {
  let item: HTMLElement;
  let detach: () => void;
  let dismissed: number;

  beforeEach(() => {
    item = document.createElement('li');
    item.tabIndex = -1;
    document.body.append(item);
    vi.spyOn(item, 'getBoundingClientRect').mockReturnValue(
      DOMRect.fromRect({ x: 16, y: 700, width: 368, height: 60 }),
    );
    dismissed = 0;
    detach = attachToastSwipe(item, {
      enabled: () => true,
      placement: () => 'bottom',
      threshold: () => 48,
      onDismiss: () => {
        dismissed += 1;
      },
    });
  });

  afterEach(() => {
    detach();
    item.remove();
    vi.restoreAllMocks();
  });

  it('draws the hand on the element and locks the first axis', () => {
    press('pointerdown', 100, 700, 0);
    press('pointermove', 110, 702, 16);
    press('pointermove', 140, 730, 32);

    expect(item.hasAttribute('data-dragging')).toBe(true);
    expect(item.style.getPropertyValue('--slotted-toast-swipe-x')).toBe('40px');
    expect(item.style.getPropertyValue('--slotted-toast-swipe-y')).toBe('0px');
  });

  it('carries a dismissed message off the screen in the direction of the release', () => {
    press('pointerdown', 100, 700, 0);
    press('pointermove', 120, 700, 16);
    press('pointermove', 170, 700, 32);
    press('pointerup', 170, 700, 40);

    expect(dismissed).toBe(1);
    expect(item.hasAttribute('data-swiped')).toBe(true);
    expect(item.hasAttribute('data-dragging')).toBe(false);
    expect(item.style.getPropertyValue('--slotted-toast-swipe-x')).toBe(
      `${String(window.innerWidth - 16)}px`,
    );
  });

  it('springs back a short, slow release and writes nothing on it', () => {
    press('pointerdown', 100, 700, 0);
    press('pointermove', 120, 700, 16);
    press('pointerup', 120, 700, 200);

    expect(dismissed).toBe(0);
    expect(item.hasAttribute('data-swiped')).toBe(false);
    expect(item.style.getPropertyValue('--slotted-toast-swipe-x')).toBe('');
  });

  it('springs back a press the browser cancelled, however far it went', () => {
    press('pointerdown', 100, 700, 0);
    press('pointermove', 200, 700, 16);
    press('pointercancel', 200, 700, 20);

    expect(dismissed).toBe(0);
  });

  it('ends a press whose capture was taken away, and takes the next one', () => {
    press('pointerdown', 100, 700, 0);
    press('pointermove', 200, 700, 16);
    press('lostpointercapture', 200, 700, 20);

    expect(dismissed).toBe(0);
    expect(item.hasAttribute('data-dragging')).toBe(false);

    press('pointerdown', 100, 700, 100);
    press('pointermove', 120, 700, 116);
    press('pointermove', 170, 700, 132);
    press('pointerup', 170, 700, 140);

    expect(dismissed).toBe(1);
  });

  it('focuses the message for a finger that tapped it', () => {
    press('pointerdown', 100, 700, 0, 'touch');
    press('pointerup', 100, 700, 80, 'touch');

    expect(document.activeElement).toBe(item);
  });

  it('starts nothing on a control inside the message', () => {
    const button = document.createElement('button');
    item.append(button);

    press('pointerdown', 100, 700, 0, 'mouse', button);
    press('pointermove', 200, 700, 16);
    press('pointerup', 200, 700, 20);

    expect(dismissed).toBe(0);
    expect(item.hasAttribute('data-dragging')).toBe(false);
  });

  function press(
    type: string,
    x: number,
    y: number,
    at: number,
    pointerType = 'mouse',
    target: Element = item,
  ) {
    const event = new MouseEvent(type, { bubbles: true, button: 0, clientX: x, clientY: y });
    Object.defineProperties(event, {
      pointerId: { value: 1 },
      pointerType: { value: pointerType },
      timeStamp: { value: at },
    });
    target.dispatchEvent(event);
  }
});
