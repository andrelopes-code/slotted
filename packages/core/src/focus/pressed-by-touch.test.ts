import { describe, expect, it } from 'vitest';

import { pressedByTouch } from './pressed-by-touch';

describe('pressedByTouch', () => {
  it.each([
    ['touch', true],
    ['pen', true],
    ['mouse', false],
    ['', false],
  ])('reads a press of pointerType "%s" as %s', (pointerType, expected) => {
    const event = new MouseEvent('click');
    Object.defineProperty(event, 'pointerType', { value: pointerType });

    expect(pressedByTouch(event)).toBe(expected);
  });

  it('reads a click with no pointer type, from a key, as no touch', () => {
    expect(pressedByTouch(new MouseEvent('click'))).toBe(false);
  });
});
