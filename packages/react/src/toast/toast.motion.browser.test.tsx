import { act, render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { cdp } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { createToaster, ToasterProvider, ToastRegion } from './index';

/**
 * A theme that paints the raised message with a translucent surface blurs
 * what is under it through the family's filter token; a reader who asked for
 * less transparency gets no filter whatever the theme set.
 */
describe('the raised message’s backdrop filter', () => {
  afterEach(async () => {
    await cdp().send('Emulation.setEmulatedMedia', { features: [] });
  });

  function filter(token?: string) {
    const toaster = createToaster();
    render(
      <ToasterProvider value={toaster}>
        <div
          style={
            token === undefined ? {} : { ['--slotted-toast-backdrop-filter' as string]: token }
          }
        >
          <ToastRegion attach="inline" />
        </div>
      </ToasterProvider>,
    );
    act(() => {
      toaster.show({ title: 'Draft saved' });
    });
    const item = document.querySelector('[data-ui="toast"] [data-part="item"]') as HTMLElement;
    expect(item.getAttribute('data-variant')).toBe('raised');
    return getComputedStyle(item).backdropFilter;
  }

  it('is the theme’s token', () => {
    expect(filter('blur(9px)')).toBe('blur(9px)');
  });

  it('is none by default', () => {
    expect(filter()).toBe('none');
  });

  it('is none under reduced transparency', async () => {
    await cdp().send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
    });
    expect(filter('blur(9px)')).toBe('none');
  });
});

/**
 * A finger throws the message to the side. Released, it goes on the way it
 * was going and leaves the screen; it does not travel back to its own place
 * first. Read off the computed translate a few frames after the release.
 */
describe('the swipe', () => {
  /**
   * The pile places each message with `translate`. A drag adds to that place;
   * it replaced it, and a message dragged from the top of an open pile fell to
   * the front one's place, behind it.
   */
  it('moves a message of an open pile from its own place, on its own axis', async () => {
    const toaster = createToaster();
    render(
      <ToasterProvider value={toaster}>
        <div style={MOTION}>
          <ToastRegion attach="inline" placement="bottom" stacking="stack" />
        </div>
      </ToasterProvider>,
    );
    act(() => {
      for (const id of ['SH-2201', 'SH-2202', 'SH-2203']) {
        toaster.show({ id, title: `${id} received`, duration: 0, dismissible: false });
      }
    });
    const items = () => [
      ...document.querySelectorAll<HTMLElement>('[data-ui="toast"] [data-part="item"]'),
    ];
    await vi.waitFor(() => {
      expect(items().every((item) => item.hasAttribute('data-open'))).toBe(true);
    });
    act(() => {
      items()[2]?.focus();
    });
    await vi.waitFor(() => {
      expect(document.querySelector('[data-ui="toast"]')?.hasAttribute('data-expanded')).toBe(true);
    });
    await new Promise((resolve) => setTimeout(resolve, 400));
    const top = items()[2] as HTMLElement;
    const before = top.getBoundingClientRect();

    const frameBox = window.frameElement?.getBoundingClientRect();
    const y = (frameBox?.top ?? 0) + before.top + before.height / 2;
    const at = (dx: number) => [{ x: (frameBox?.left ?? 0) + before.left + 40 + dx, y }];
    await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0) });
    for (let step = 1; step <= 3; step += 1) {
      await cdp().send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: at(step * 10),
      });
      await frame();
    }
    const during = top.getBoundingClientRect();
    await cdp().send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });

    expect(Math.round(during.left - before.left)).toBe(30);
    expect(Math.round(during.top)).toBe(Math.round(before.top));
  });

  it('carries a thrown message on past the point it was released', async () => {
    const toaster = createToaster();
    render(
      <ToasterProvider value={toaster}>
        <div style={MOTION}>
          <ToastRegion attach="inline" placement="bottom" />
        </div>
      </ToasterProvider>,
    );
    act(() => {
      toaster.show({ title: 'Draft saved', duration: 0, dismissible: false });
    });
    const item = document.querySelector<HTMLElement>('[data-ui="toast"] [data-part="item"]')!;
    await vi.waitFor(() => {
      expect(item.hasAttribute('data-open')).toBe(true);
    });

    const box = item.getBoundingClientRect();
    const frameBox = window.frameElement?.getBoundingClientRect();
    const y = (frameBox?.top ?? 0) + box.top + box.height / 2;
    const at = (dx: number) => [{ x: (frameBox?.left ?? 0) + box.left + 40 + dx, y }];
    await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0) });
    for (let step = 1; step <= 6; step += 1) {
      await cdp().send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: at(step * 16),
      });
      await frame();
    }
    const released = offset(item);
    await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await frame();
    await frame();

    expect(released).toBeGreaterThan(48);
    expect(item.hasAttribute('data-swiped')).toBe(true);
    expect(offset(item)).toBeGreaterThan(released);
  });
});

/**
 * The motion scale a theme supplies. With none, every duration in the sheet is
 * invalid at computed-value time and nothing transitions at all.
 */
const MOTION = {
  position: 'relative',
  width: 375,
  height: 300,
  '--slotted-duration-short': '150ms',
  '--slotted-duration-medium': '250ms',
  '--slotted-easing-enter': 'cubic-bezier(0.05, 0.7, 0.1, 1)',
  '--slotted-easing-exit': 'cubic-bezier(0.3, 0, 0.8, 0.15)',
  '--slotted-easing-standard': 'cubic-bezier(0.2, 0, 0, 1)',
} as CSSProperties;

/** How far the hand has carried the message: the transform, over its place in the pile. */
function offset(item: HTMLElement): number {
  return new DOMMatrixReadOnly(getComputedStyle(item).transform).m41;
}

function frame() {
  return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}

/**
 * A message that leaves, in a column or in a pile, lets the others take its
 * place while it is leaving, in motion. A column that reflowed when the message
 * was removed moved the one above it by its whole height in one frame; a pile
 * that counted the leaving message held the rest until it was gone.
 */
describe('the room a leaving message gives up', () => {
  for (const stacking of ['list', 'stack'] as const) {
    it(`is taken in motion, while it leaves, in a ${stacking}`, async () => {
      const toaster = createToaster();
      render(
        <ToasterProvider value={toaster}>
          <div style={MOTION}>
            <ToastRegion attach="inline" placement="bottom" stacking={stacking} />
          </div>
        </ToasterProvider>,
      );
      act(() => {
        for (const id of ['A1', 'B2', 'C3']) {
          toaster.show({ id, title: id, duration: 0, dismissible: false });
        }
      });
      const find = (id: string) =>
        [...document.querySelectorAll<HTMLElement>('[data-ui="toast"] [data-part="item"]')].find(
          (item) => item.textContent === id,
        );
      await vi.waitFor(() => {
        expect(find('A1')?.hasAttribute('data-open')).toBe(true);
      });
      for (let f = 0; f < 20; f += 1) await frame();

      /* The middle one in a column, the front one in a pile. */
      const leaving = stacking === 'list' ? 'B2' : 'C3';
      const watched = find(stacking === 'list' ? 'A1' : 'B2') as HTMLElement;
      const start = watched.getBoundingClientRect().top;
      const path: number[] = [];
      let movedWhileLeaving = false;
      act(() => {
        toaster.dismiss(leaving);
      });
      for (let f = 0; f < 30; f += 1) {
        await frame();
        path.push(watched.getBoundingClientRect().top);
        if (find(leaving) !== undefined && path.at(-1) !== start) movedWhileLeaving = true;
      }

      const steps = path.map((top, index) => Math.abs(top - (path[index - 1] ?? start)));
      const travel = Math.abs((path.at(-1) ?? start) - start);
      expect(travel).toBeGreaterThan(2);
      expect(movedWhileLeaving).toBe(true);
      expect(Math.max(...steps)).toBeLessThan(travel * 0.5);
    });
  }
});
