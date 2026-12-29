import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { createBackToTop, READ_PROPERTY } from './back-to-top';
import { observeFabBadge } from './badge';
import { fabHintSide, fabHintText } from './hint';
import { createFabMenu, observeFabHover } from './menu';
import { createFabMove, neighbor } from './move';
import { observeFabPress, PRESS_X_PROPERTY } from './press';
import { COMPLETE_DURATION, createFabProgress } from './progress';
import { LABEL_SIZE_PROPERTY, observeFabSwap } from './swap';

afterEach(() => {
  document.body.innerHTML = '';
  vi.useRealTimers();
});

describe('neighbor', () => {
  it.each([
    ['bottom-end', { x: -1, y: 0 }, false, 'bottom-start'],
    ['bottom-end', { x: 1, y: 0 }, false, 'bottom-end'],
    ['bottom-end', { x: 1, y: 0 }, true, 'bottom-start'],
    ['bottom-end', { x: 0, y: -1 }, false, 'center-end'],
    ['top-start', { x: 0, y: -1 }, false, 'top-start'],
  ])('from %s by %o, rtl %s, is %s', (from, way, rtl, expected) => {
    expect(neighbor(from, way, rtl)).toBe(expected);
  });
});

describe('createFabMove', () => {
  const onMove = vi.fn();
  let root: HTMLElement;
  let stack: HTMLElement;
  let button: HTMLElement;

  beforeEach(() => {
    onMove.mockClear();
    document.body.innerHTML = `
      <div data-placement="bottom-end">
        <div data-part="stack"><button data-part="button">Ask</button></div>
      </div>`;
    root = document.querySelector('[data-placement]')!;
    stack = root.querySelector('[data-part="stack"]')!;
    button = root.querySelector('button')!;
    root.getBoundingClientRect = () => box(0, 744, 390, 0);
    stack.getBoundingClientRect = () => {
      const [x = 0, y = 0] = stack.style.translate
        .split(' ')
        .map((part) => Number.parseFloat(part) || 0);
      const [block, inline] = root.getAttribute('data-placement')!.split('-');
      const top = { bottom: 688, center: 356, top: 24 }[block!]!;

      return box((inline === 'end' ? 318 : 16) + x, top + y, 56, 56);
    };
  });

  it('asks for the place nearest to where it is let go', () => {
    const handle = createFabMove({ onMove, root, stack });
    drag(-300, -600);

    expect(onMove).toHaveBeenCalledWith('top-start', 'pointer', expect.anything());
    handle.destroy();
  });

  it('holds the button between its places, wherever the finger goes', () => {
    const handle = createFabMove({ onMove, root, stack });
    fire('pointerdown', 340, 700);
    for (let step = 0; step < 20; step += 1) fire('pointermove', -500, -500);

    expect(stack.getBoundingClientRect().left).toBeCloseTo(16, 0);
    expect(stack.getBoundingClientRect().top).toBeCloseTo(24, 0);
    expect(root.getAttribute('data-placement')).toBe('bottom-end');
    handle.destroy();
  });

  it('leaves a press shorter than a drag to the button', () => {
    const handle = createFabMove({ onMove, root, stack });
    drag(-6, -4);

    expect(onMove).not.toHaveBeenCalled();
    expect(root.hasAttribute('data-dragging')).toBe(false);
    handle.destroy();
  });

  it('puts the button back on Escape', () => {
    const handle = createFabMove({ onMove, root, stack });
    fire('pointerdown', 340, 700);
    fire('pointermove', 100, 100);
    expect(root.hasAttribute('data-dragging')).toBe(true);

    button.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }));
    fire('pointerup', 100, 100);

    expect(root.hasAttribute('data-dragging')).toBe(false);
    expect(stack.style.translate).toBe('');
    expect(onMove).not.toHaveBeenCalled();
    handle.destroy();
  });

  it('moves one place with an arrow key, and leaves the vertical ones to a menu button', () => {
    const handle = createFabMove({ onMove, root, stack });
    key('ArrowUp');
    expect(onMove).toHaveBeenLastCalledWith('center-end', 'keyboard', expect.anything());

    onMove.mockClear();
    button.setAttribute('aria-haspopup', 'menu');
    key('ArrowUp');
    expect(onMove).not.toHaveBeenCalled();

    key('ArrowLeft');
    expect(onMove).toHaveBeenLastCalledWith('bottom-start', 'keyboard', expect.anything());
    handle.destroy();
  });

  function drag(x: number, y: number) {
    fire('pointerdown', 340, 700);
    fire('pointermove', 340 + x, 700 + y);
    fire('pointerup', 340 + x, 700 + y);
  }

  function fire(type: string, clientX: number, clientY: number) {
    button.dispatchEvent(
      new MouseEvent(type, { bubbles: true, cancelable: true, clientX, clientY }),
    );
  }

  function key(name: string) {
    button.dispatchEvent(
      new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: name }),
    );
  }
});

describe('createFabMenu', () => {
  let button: HTMLElement;
  let menu: HTMLElement;
  let items: HTMLElement[];

  beforeEach(() => {
    document.body.innerHTML = `
      <button>Create</button>
      <div role="menu" tabindex="-1" aria-orientation="vertical">
        <button role="menuitem" tabindex="-1">Order</button>
        <button role="menuitem" tabindex="-1">Customer</button>
        <button role="menuitem" tabindex="-1">Product</button>
      </div>`;
    button = document.querySelector('button')!;
    items = [...document.querySelectorAll<HTMLElement>('[role="menuitem"]')];
    menu = document.querySelector('[role="menu"]')!;
  });

  it.each([
    ['first', 0],
    ['last', 2],
  ] as const)('takes the focus to the %s action', (entry, index) => {
    const handle = createFabMenu({ button, entry, menu, onClose: vi.fn() });

    expect(document.activeElement).toBe(items[index]);
    handle.destroy();
  });

  it('takes the focus itself under a finger, and goes on to an end from there', () => {
    const handle = createFabMenu({ button, entry: 'menu', menu, onClose: vi.fn() });
    expect(document.activeElement).toBe(menu);

    key('ArrowDown');
    expect(document.activeElement).toBe(items[0]);

    key('ArrowUp');
    expect(document.activeElement).toBe(items[2]);
    handle.destroy();
  });

  it('closes on Escape and on Tab, each with its reason', () => {
    const onClose = vi.fn();
    const handle = createFabMenu({ button, entry: 'first', menu, onClose });
    key('Escape');
    expect(onClose).toHaveBeenLastCalledWith('escape', expect.anything());

    key('Tab');
    expect(onClose).toHaveBeenLastCalledWith('blur', expect.anything());
    expect(document.activeElement).toBe(button);
    handle.destroy();
  });

  function key(name: string) {
    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: name }),
    );
  }
});

describe('observeFabHover', () => {
  it('opens under a mouse alone, and closes once it has been gone a moment', () => {
    vi.useFakeTimers();
    const stack = document.createElement('div');
    const onChange = vi.fn();
    const stop = observeFabHover(stack, onChange);

    pointer('pointerenter', 'touch');
    expect(onChange).not.toHaveBeenCalled();

    pointer('pointerenter', 'mouse');
    expect(onChange).toHaveBeenLastCalledWith(true, expect.anything());

    pointer('pointerleave', 'mouse');
    vi.advanceTimersByTime(159);
    expect(onChange).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(1);
    expect(onChange).toHaveBeenLastCalledWith(false, expect.anything());
    stop();

    function pointer(type: string, pointerType: string) {
      stack.dispatchEvent(Object.assign(new Event(type), { pointerType }));
    }
  });
});

describe('createFabProgress', () => {
  it('tells each quarter once, then the end, then that it is over', () => {
    vi.useFakeTimers();
    const calls = { onComplete: vi.fn(), onQuarter: vi.fn(), onSettle: vi.fn() };
    const progress = createFabProgress(calls);
    for (const value of [0, 10, 26, 30, 60, 99, 100, 100]) progress.update(value);

    expect(calls.onQuarter.mock.calls).toEqual([[25], [50], [75]]);
    expect(calls.onComplete).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(COMPLETE_DURATION);
    expect(calls.onSettle).toHaveBeenCalledTimes(1);

    progress.update(null);
    progress.update(100);
    expect(calls.onComplete).toHaveBeenCalledTimes(2);
    progress.destroy();
  });

  it('is over at once when the work begins again before it was', () => {
    vi.useFakeTimers();
    const calls = { onComplete: vi.fn(), onQuarter: vi.fn(), onSettle: vi.fn() };
    const progress = createFabProgress(calls);
    progress.update(100);

    progress.update(0);
    expect(calls.onSettle).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(COMPLETE_DURATION);
    expect(calls.onSettle).toHaveBeenCalledTimes(1);
    progress.destroy();
  });
});

describe('createBackToTop', () => {
  it('comes past the threshold and says how much was read', () => {
    const scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    Object.defineProperty(scroller, 'scrollHeight', { value: 1600 });
    Object.defineProperty(scroller, 'clientHeight', { value: 600 });
    const button = document.createElement('button');
    scroller.append(button);
    document.body.append(scroller);
    const handle = createBackToTop({ button, threshold: 120 });
    expect(button.hasAttribute('data-shown')).toBe(false);

    scroller.scrollTop = 500;
    scroller.dispatchEvent(new Event('scroll'));

    expect(button.hasAttribute('data-shown')).toBe(true);
    expect(button.style.getPropertyValue(READ_PROPERTY)).toBe('0.5');
    handle.destroy();
  });
});

describe('observeFabSwap', () => {
  it('lays a copy of what was there over what is there now', async () => {
    const label = document.createElement('span');
    label.innerHTML = '<span>New</span>';
    const face = label.firstElementChild as HTMLElement;
    face.getBoundingClientRect = () => box(0, 0, (face.textContent ?? '').length * 10, 20);
    let ended = () => {};
    HTMLElement.prototype.getAnimations = () => [
      { finished: new Promise<void>((resolve) => (ended = resolve)) } as unknown as Animation,
    ];
    const handle = observeFabSwap(label, true);
    expect(label.style.getPropertyValue(LABEL_SIZE_PROPERTY)).toBe('30px');

    face.textContent = 'Edit order';
    await Promise.resolve();
    const ghost = label.querySelector('[data-ghost]')!;
    expect(ghost.textContent).toBe('New');
    expect(ghost.getAttribute('aria-hidden')).toBe('true');
    await new Promise((resolve) => requestAnimationFrame(resolve));
    expect(label.style.getPropertyValue(LABEL_SIZE_PROPERTY)).toBe('100px');

    ended();
    await new Promise((resolve) => setTimeout(resolve));
    expect(label.querySelector('[data-ghost]')).toBeNull();
    handle.destroy();
    Reflect.deleteProperty(HTMLElement.prototype, 'getAnimations');
  });
});

describe('observeFabBadge', () => {
  it('tells a number that grew, and no number that shrank', async () => {
    const badge = document.createElement('span');
    badge.innerHTML = '<span>3</span>';
    const stop = observeFabBadge(badge);

    badge.firstElementChild!.textContent = '2';
    await Promise.resolve();
    expect(badge.hasAttribute('data-pulse')).toBe(false);

    badge.firstElementChild!.textContent = '4';
    await Promise.resolve();
    expect(badge.getAttribute('data-pulse')).toBe('odd');

    badge.firstElementChild!.textContent = '5';
    await Promise.resolve();
    expect(badge.getAttribute('data-pulse')).toBe('even');
    stop();
  });

  it('tells the first of a count that was not drawn at nought', async () => {
    const badge = document.createElement('span');
    badge.innerHTML = '<span style="display: none"><span></span></span>';
    const count = badge.firstElementChild as HTMLElement;
    const stop = observeFabBadge(badge);

    count.style.display = '';
    count.firstElementChild!.textContent = '1';
    await Promise.resolve();
    expect(badge.getAttribute('data-pulse')).toBe('odd');
    stop();
  });
});

describe('fabHintText', () => {
  it.each([
    ['a folded label', 'data-extended="auto" data-folded=""', 'New order'],
    ['a label kept away', 'data-extended="false"', 'New order'],
    ['a label the reader sees', 'data-extended="auto"', ''],
    ['a label that never folds', 'data-extended="true" data-folded=""', ''],
    ['open actions', 'data-extended="false" data-open=""', ''],
  ])('with %s', (_, state, expected) => {
    document.body.innerHTML = `
      <div data-ui="fab" ${state}>
        <button><span data-part="label"><span data-face="label"> New order </span></span></button>
      </div>`;

    expect(fabHintText(document.querySelector('button')!)).toBe(expected);
  });

  /* The labels of a group stay under their icons as the page scrolls. */
  it.each([
    ['as the page scrolls', 'data-extended="auto" data-folded=""', ''],
    ['with the labels kept away', 'data-extended="false"', 'Guide'],
  ])('in a group, %s', (_, state, expected) => {
    document.body.innerHTML = `
      <div data-ui="fab" ${state}><div data-part="group">
        <button><span data-part="label"><span data-face="label">Guide</span></span></button>
      </div></div>`;

    expect(fabHintText(document.querySelector('button')!)).toBe(expected);
  });

  it('is the name of a button with only an icon', () => {
    document.body.innerHTML = '<div data-ui="fab"><button aria-label="Back to top"></button></div>';

    expect(fabHintText(document.querySelector('button')!)).toBe('Back to top');
  });

  it.each([
    ['bottom-end', 'inline-start'],
    ['top-start', 'inline-end'],
    ['top-center', 'bottom'],
    ['bottom-center', 'top'],
  ] as const)('from %s stands at %s', (placement, side) => {
    expect(fabHintSide(placement)).toBe(side);
  });
});

describe('observeFabPress', () => {
  it('says where the press landed, and turns with each one', () => {
    const button = document.createElement('button');
    button.getBoundingClientRect = () => box(100, 0, 56, 56);
    const stop = observeFabPress(button);
    button.dispatchEvent(new MouseEvent('pointerdown', { clientX: 120 }));
    expect(button.style.getPropertyValue(PRESS_X_PROPERTY)).toBe('20px');
    expect(button.getAttribute('data-press')).toBe('odd');

    button.dispatchEvent(new MouseEvent('pointerdown', { clientX: 130 }));
    expect(button.getAttribute('data-press')).toBe('even');
    stop();
  });
});

function box(left: number, top: number, width: number, height: number): DOMRect {
  return { bottom: top + height, height, left, right: left + width, top, width } as DOMRect;
}
