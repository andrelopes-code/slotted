import { describe, expect, it } from 'vitest';

import { observeKeyboardInset } from './index';

function fakeView(innerHeight: number) {
  const listeners = new Map<string, () => void>();
  const viewport = {
    height: innerHeight,
    offsetTop: 0,
    addEventListener: (type: string, listener: () => void) => listeners.set(type, listener),
    removeEventListener: (type: string) => listeners.delete(type),
  };
  return {
    listeners,
    view: { innerHeight, visualViewport: viewport } as unknown as Window,
    viewport,
  };
}

describe('observeKeyboardInset', () => {
  it('reports the band of the layout viewport below the visual one', () => {
    const { listeners, view, viewport } = fakeView(800);
    const seen: number[] = [];
    const stop = observeKeyboardInset(view, (pixels) => seen.push(pixels));
    expect(seen).toEqual([0]);

    viewport.height = 500;
    listeners.get('resize')?.();
    expect(seen).toEqual([0, 300]);

    viewport.offsetTop = 40;
    listeners.get('scroll')?.();
    expect(seen).toEqual([0, 300, 260]);

    stop();
    expect(listeners.size).toBe(0);
  });

  /* The address bar moves the visual viewport too; only a field that types brings a keyboard. */
  it('reads no keyboard while focus is not in a field that types', () => {
    const listeners = new Map<string, () => void>();
    const viewport = {
      height: 800,
      offsetTop: 0,
      addEventListener: (type: string, listener: () => void) => listeners.set(type, listener),
      removeEventListener: (type: string) => listeners.delete(type),
    };
    const view = Object.assign(window, { visualViewport: viewport }) as unknown as Window;
    Object.defineProperty(view, 'innerHeight', { configurable: true, value: 856 });
    const seen: number[] = [];
    const stop = observeKeyboardInset(view, (pixels) => seen.push(pixels));

    listeners.get('resize')?.();
    expect(seen.at(-1) ?? 0).toBe(0);

    const field = document.createElement('input');
    document.body.append(field);
    field.focus();
    listeners.get('resize')?.();
    expect(seen.at(-1)).toBe(56);

    stop();
    field.remove();
  });

  it('answers nothing where there is no visual viewport', () => {
    const seen: number[] = [];
    observeKeyboardInset({} as Window, (pixels) => seen.push(pixels))();
    expect(seen).toEqual([]);
  });
});
