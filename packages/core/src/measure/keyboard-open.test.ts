import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { observeKeyboard } from './index';

describe('observeKeyboard', () => {
  let coarse: boolean;
  let viewport: EventTarget & { height: number; scale: number };
  let field: HTMLInputElement;
  let seen: boolean[];
  let stop: () => void;

  beforeEach(() => {
    coarse = true;
    viewport = Object.assign(new EventTarget(), { height: 800, scale: 1 });
    vi.stubGlobal('visualViewport', viewport);
    vi.stubGlobal('matchMedia', () => ({
      get matches() {
        return coarse;
      },
    }));
    vi.stubGlobal('innerHeight', 800);
    vi.stubGlobal('innerWidth', 390);
    field = document.createElement('input');
    document.body.append(field);
    seen = [];
    stop = observeKeyboard(window, (open) => seen.push(open));
  });

  afterEach(() => {
    stop();
    field.remove();
    vi.unstubAllGlobals();
  });

  it('opens when the keys cover the layout viewport under a field that types', () => {
    field.focus();
    resize({ visual: 460 });

    expect(seen).toEqual([true]);
  });

  /* `interactive-widget=resizes-content` and older web views shrink the layout itself. */
  it('opens when the layout viewport itself shrank', () => {
    field.focus();
    resize({ visual: 460, layout: 460 });

    expect(seen).toEqual([true]);
  });

  /* Focus leaves the field before the keys do: a bar drawn then flashed on top of them. */
  it('stays open after focus left, until the keys are gone', () => {
    field.focus();
    resize({ visual: 460, layout: 460 });
    field.blur();
    viewport.dispatchEvent(new Event('scroll'));
    expect(seen).toEqual([true]);

    resize({ visual: 800, layout: 800 });
    expect(seen).toEqual([true, false]);
  });

  it('closes when the keys are dismissed and focus stays', () => {
    field.focus();
    resize({ visual: 460 });
    resize({ visual: 800 });

    expect(seen).toEqual([true, false]);
  });

  it('reads no keyboard in the browser bars, in a zoom, or without a field', () => {
    resize({ visual: 460 });
    resize({ visual: 800 });
    field.focus();
    resize({ visual: 700 });
    viewport.scale = 2;
    resize({ visual: 400 });

    expect(seen).toEqual([]);
  });

  it('reads no keyboard where the pointer is fine: that is a window being resized', () => {
    coarse = false;
    field.focus();
    resize({ visual: 460, layout: 460 });

    expect(seen).toEqual([]);
  });

  function resize({ visual, layout = 800 }: { visual: number; layout?: number }) {
    viewport.height = visual;
    vi.stubGlobal('innerHeight', layout);
    viewport.dispatchEvent(new Event('resize'));
  }
});
