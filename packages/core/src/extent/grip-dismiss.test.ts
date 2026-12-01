import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { attachGripDismiss } from './grip-dismiss';

/** jsdom has no `PointerEvent` constructor; a mouse event with the pointer's fields stands in. */
function pointer(type: string, clientY: number, timeStamp: number): PointerEvent {
  const event = new MouseEvent(type, { bubbles: true, button: 0, clientY }) as PointerEvent;
  Object.defineProperty(event, 'pointerId', { value: 1 });
  Object.defineProperty(event, 'timeStamp', { value: timeStamp });
  return event;
}

describe('attachGripDismiss', () => {
  let grip: HTMLElement;
  let sheet: HTMLElement;
  let onDismiss: ReturnType<typeof vi.fn<(event: PointerEvent | TouchEvent) => void>>;
  let detach: () => void;

  beforeEach(() => {
    sheet = document.createElement('div');
    grip = document.createElement('span');
    sheet.append(grip);
    document.body.append(sheet);
    Object.defineProperty(sheet, 'offsetHeight', { value: 400 });
    onDismiss = vi.fn<(event: PointerEvent | TouchEvent) => void>();
    detach = attachGripDismiss({ grip, sheet, onDismiss });
  });

  afterEach(() => {
    detach();
    sheet.remove();
  });

  /** A pull of `by` pixels over `ms` milliseconds, released at once. */
  function pull(by: number, ms: number) {
    grip.dispatchEvent(pointer('pointerdown', 100, 0));
    grip.dispatchEvent(pointer('pointermove', 100 + by / 2, ms / 2));
    grip.dispatchEvent(pointer('pointermove', 100 + by, ms));
    grip.dispatchEvent(pointer('pointerup', 100 + by, ms));
  }

  it('moves the sheet with the hand', () => {
    grip.dispatchEvent(pointer('pointerdown', 100, 0));
    grip.dispatchEvent(pointer('pointermove', 160, 50));

    expect(sheet.style.translate).toBe('0 60px');
    expect(sheet.style.transition).toBe('none');
  });

  it('dismisses past half the sheet, and keeps the offset it was let go at', () => {
    pull(240, 1000);

    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(sheet.style.translate).toBe('0 240px');
  });

  it('dismisses on a flick down shorter than half', () => {
    pull(80, 50);

    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('puts the sheet back on a slow, short pull', () => {
    pull(120, 1000);

    expect(onDismiss).not.toHaveBeenCalled();
    expect(sheet.style.translate).toBe('');
    expect(sheet.style.transition).toBe('');
  });

  it('takes a pull up as no pull', () => {
    pull(-200, 50);

    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('takes the offset of a dismissal back on the next attach', () => {
    pull(240, 1000);
    detach();

    detach = attachGripDismiss({ grip, sheet, onDismiss });

    expect(sheet.style.translate).toBe('');
  });

  it('dims the scrim with the pull, and gives it back to the stylesheet on a release', () => {
    detach();
    const scrim = document.createElement('div');
    detach = attachGripDismiss({ grip, scrim, sheet, onDismiss });

    grip.dispatchEvent(pointer('pointerdown', 100, 0));
    grip.dispatchEvent(pointer('pointermove', 200, 500));
    expect(scrim.style.opacity).toBe('0.75');
    expect(scrim.style.transition).toBe('none');

    grip.dispatchEvent(pointer('pointerup', 200, 1000));
    expect(scrim.style.opacity).toBe('');
    expect(scrim.style.transition).toBe('');
  });

  it('hands the scrim to the closing stylesheet in the task of a dismissing pull', () => {
    detach();
    const scrim = document.createElement('div');
    const seen: string[] = [];
    onDismiss.mockImplementation(() => seen.push(scrim.style.opacity));
    detach = attachGripDismiss({ grip, scrim, sheet, onDismiss });

    pull(300, 1000);

    expect(seen).toEqual(['0.25']);
    expect(scrim.style.opacity).toBe('');
    expect(scrim.style.transition).toBe('');
  });

  describe('a touch on the body', () => {
    let body: HTMLElement;

    beforeEach(() => {
      body = document.createElement('div');
      sheet.append(body);
    });

    it('moves the sheet with the finger when its first move goes down', () => {
      body.dispatchEvent(touchEvent('touchstart', 0, 100, 0));
      const moved = touchEvent('touchmove', 0, 160, 50);
      body.dispatchEvent(moved);

      expect(moved.defaultPrevented).toBe(true);
      expect(sheet.style.translate).toBe('0 60px');
    });

    it('dismisses on a release past half the sheet', () => {
      swipe(body, 0, 240, 1000);

      expect(onDismiss).toHaveBeenCalledTimes(1);
      expect(sheet.style.translate).toBe('0 240px');
    });

    it('dismisses on a flick down shorter than half', () => {
      swipe(body, 0, 80, 50);

      expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it('puts the sheet back on a slow, short pull', () => {
      swipe(body, 0, 120, 1000);

      expect(onDismiss).not.toHaveBeenCalled();
      expect(sheet.style.translate).toBe('');
    });

    it('leaves a touch whose first move goes up or sideways to the scroll', () => {
      for (const [dx, dy] of [
        [0, -10],
        [20, 10],
      ] as const) {
        body.dispatchEvent(touchEvent('touchstart', 0, 100, 0));
        const first = touchEvent('touchmove', dx, 100 + dy, 16);
        body.dispatchEvent(first);
        body.dispatchEvent(touchEvent('touchmove', 0, 400, 32));
        body.dispatchEvent(touchEvent('touchend', 0, 400, 48));

        expect(first.defaultPrevented).toBe(false);
      }

      expect(sheet.style.translate).toBe('');
      expect(onDismiss).not.toHaveBeenCalled();
    });

    it('leaves a touch inside a scroll below its top to that scroll', () => {
      body.style.overflowY = 'auto';
      Object.defineProperty(body, 'scrollTop', { configurable: true, value: 40 });
      const inner = document.createElement('p');
      body.append(inner);

      swipe(inner, 0, 300, 1000);

      expect(sheet.style.translate).toBe('');
      expect(onDismiss).not.toHaveBeenCalled();
    });

    it('leaves a move the browser already scrolls by to the scroll', () => {
      body.dispatchEvent(touchEvent('touchstart', 0, 100, 0));
      body.dispatchEvent(touchEvent('touchmove', 0, 160, 50, false));

      expect(sheet.style.translate).toBe('');
    });

    it('keeps the pull of the first finger when a second one lands', () => {
      body.dispatchEvent(touchEvent('touchstart', 0, 100, 0));
      body.dispatchEvent(touchEvent('touchmove', 0, 200, 500));
      const second = new Event('touchstart', { bubbles: true });
      const finger = { clientX: 0, clientY: 300, identifier: 8 };
      Object.defineProperty(second, 'touches', { value: [{ identifier: 7 }, finger] });
      Object.defineProperty(second, 'changedTouches', { value: [finger] });
      body.dispatchEvent(second);
      body.dispatchEvent(touchEvent('touchmove', 0, 400, 1000));
      body.dispatchEvent(touchEvent('touchend', 0, 400, 1000));

      expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it('puts the sheet back when the browser cancels the touch', () => {
      body.dispatchEvent(touchEvent('touchstart', 0, 100, 0));
      body.dispatchEvent(touchEvent('touchmove', 0, 400, 50));
      body.dispatchEvent(touchEvent('touchcancel', 0, 400, 60));

      expect(onDismiss).not.toHaveBeenCalled();
      expect(sheet.style.translate).toBe('');
    });
  });
});

/**
 * jsdom has no `Touch` constructor, so a `TouchEvent` cannot carry a touch; a
 * plain event with the touch lists stands in. `touchend` and `touchcancel`
 * list the lifted finger only in `changedTouches`.
 */
function touchEvent(
  type: string,
  clientX: number,
  clientY: number,
  timeStamp: number,
  cancelable = true,
): TouchEvent {
  const event = new Event(type, { bubbles: true, cancelable }) as TouchEvent;
  const touch = { clientX, clientY, identifier: 7 };
  const lifted = type === 'touchend' || type === 'touchcancel';
  Object.defineProperty(event, 'touches', { value: lifted ? [] : [touch] });
  Object.defineProperty(event, 'changedTouches', { value: [touch] });
  Object.defineProperty(event, 'timeStamp', { value: timeStamp });

  return event;
}

/** A touch of `dy` pixels down over `ms` milliseconds on `target`, lifted at once. */
function swipe(target: HTMLElement, dx: number, dy: number, ms: number) {
  target.dispatchEvent(touchEvent('touchstart', 0, 100, 0));
  target.dispatchEvent(touchEvent('touchmove', dx / 2, 100 + dy / 2, ms / 2));
  target.dispatchEvent(touchEvent('touchmove', dx, 100 + dy, ms));
  target.dispatchEvent(touchEvent('touchend', dx, 100 + dy, ms));
}
