import { describe, expect, it } from 'vitest';

import { followRect, notePointer, pointerAt } from './pointer';

const move = (x: number, y: number, pointerType = 'mouse') => ({
  type: 'pointermove',
  clientX: x,
  clientY: y,
  pointerType,
});

function element(left: number, top: number, width: number, height: number): Element {
  const node = document.createElement('div');
  node.getBoundingClientRect = () => new DOMRect(left, top, width, height);

  return node;
}

describe('the pointer a layer follows', () => {
  it('keeps the last point over an element and forgets it on leave', () => {
    const bar = element(0, 0, 100, 20);

    notePointer(bar, move(30, 8));
    notePointer(bar, move(42, 9));
    expect(pointerAt(bar)).toEqual({ x: 42, y: 9 });

    notePointer(bar, { ...move(42, 9), type: 'pointerleave' });
    expect(pointerAt(bar)).toBeUndefined();
  });

  it('notes no point for a touch, which has no hover to follow', () => {
    const bar = element(0, 0, 100, 20);

    notePointer(bar, move(30, 8, 'touch'));

    expect(pointerAt(bar)).toBeUndefined();
  });

  it('stands at the point, or at the element edge along the axis it does not follow', () => {
    const bar = element(10, 100, 300, 24);
    const at = { x: 140, y: 110 };

    const rect = (follow: Parameters<typeof followRect>[2]) => {
      const { x, y, width, height } = followRect(bar, at, follow);
      return { x, y, width, height };
    };

    expect(rect('both')).toEqual({ x: 140, y: 110, width: 0, height: 0 });
    expect(rect('x')).toEqual({ x: 140, y: 100, width: 0, height: 24 });
    expect(rect('y')).toEqual({ x: 10, y: 110, width: 300, height: 0 });
  });
});
