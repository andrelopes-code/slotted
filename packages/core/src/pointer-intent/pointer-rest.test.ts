import { beforeEach, describe, expect, it, vi } from 'vitest';

type Follow = (event: object) => void;

const mouse = (type: string, clientX: number, clientY: number, values: object = {}) => ({
  clientX,
  clientY,
  isTrusted: true,
  pointerType: 'mouse',
  type,
  ...values,
});

/* jsdom marks no event as trusted, so the listener is called with one. */
describe('isPointerAtRest', () => {
  let isPointerAtRest: (event: unknown) => boolean;
  let move: (x: number, y: number) => boolean;

  beforeEach(async () => {
    vi.resetModules();
    const listen = vi.spyOn(document, 'addEventListener');
    ({ isPointerAtRest } = await import('./pointer-rest'));
    const follow = listen.mock.calls.find(([type]) => type === 'pointermove')![1] as Follow;
    listen.mockRestore();
    move = (x, y) => {
      const event = mouse('pointermove', x, y);
      follow(event);
      return isPointerAtRest(event);
    };
  });

  it.each(['pointerenter', 'pointerleave', 'pointerover', 'pointerout'])(
    'holds for a %s where the mouse last moved to',
    (type) => {
      move(52, 95);

      expect(isPointerAtRest(mouse(type, 52, 95))).toBe(true);
      expect(isPointerAtRest(mouse(type, 52, 96))).toBe(false);
    },
  );

  it('holds for the pointermove WebKit sends after a scroll, and for no other', () => {
    expect([move(52, 95), move(52, 95), move(53, 95)]).toEqual([false, true, false]);
  });

  it.each([
    ['a finger', mouse('pointerenter', 52, 95, { pointerType: 'touch' })],
    ['a press', mouse('pointerdown', 52, 95)],
    ['a click, a pointer event in Chromium', mouse('click', 52, 95)],
    ['an event a script dispatched', mouse('pointerenter', 52, 95, { isTrusted: false })],
    ['a key', { isTrusted: true, type: 'keydown' }],
    ['no event', undefined],
  ])('does not hold for %s', (_, event) => {
    move(52, 95);

    expect(isPointerAtRest(event)).toBe(false);
  });
});
