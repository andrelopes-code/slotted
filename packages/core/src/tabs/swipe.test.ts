import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  createTabsSwipe,
  tabsSwipeAxis,
  tabsSwipeCommits,
  tabsSwipeNeighbour,
  tabsSwipeOffset,
  tabsSwipeSpeed,
} from './swipe';
import type { TabsSwipeHandle } from './swipe';

const handles: TabsSwipeHandle[] = [];

describe('createTabsSwipe', () => {
  afterEach(() => {
    handles.splice(0).forEach((handle) => handle.destroy());
    document.body.innerHTML = '';
    vi.unstubAllGlobals();
  });

  it('selects the next tab for a swipe to the left', () => {
    const { content, select, surface } = family('one');

    drag(content, [-30, -60, -90, -120]);

    expect(select).toHaveBeenCalledTimes(1);
    expect(select.mock.calls[0]![0]).toBe('two');
    expect(select.mock.calls[0]![1]).toBeInstanceOf(PointerEvent);
    expect(surface.style.translate).toBe('');
  });

  it('skips a disabled tab', () => {
    const { content, select } = family('two');

    drag(content, [-60, -120]);

    expect(select.mock.calls[0]![0]).toBe('four');
  });

  it('follows the finger while it moves', () => {
    const { content, surface } = family('one');

    press(content, 200, 'touch');
    move(content, 170);
    move(content, 140);

    expect(surface.style.translate).toBe('-60px');
  });

  it('pulls a third of the way past the first tab, and asks for nothing', () => {
    const { content, select, surface } = family('one');

    press(content, 200, 'touch');
    move(content, 230);
    move(content, 260);

    expect(surface.style.translate).toBe('20px');

    lift(content, 260);

    expect(select).not.toHaveBeenCalled();
    expect(surface.style.translate).toBe('');
  });

  it('leaves a vertical move, a mouse and a start at the edge of the screen alone', () => {
    const { content, select } = family('one');

    press(content, 200, 'touch');
    move(content, 190, 120);
    lift(content, 80, 220);
    drag(content, [-60, -120], 'mouse');
    drag(content, [-60, -120], 'touch', 10);

    expect(select).not.toHaveBeenCalled();
  });

  it('leaves a field, an opt-out and a scroller that can still scroll to their content', () => {
    const { panel, select } = family('one');
    panel.innerHTML =
      '<input id="field"><div data-tabs-swipe="off"><span id="off">Off</span></div>' +
      '<div id="scroller" style="overflow-x: auto"><span id="row">Row</span></div>';
    const scroller = panel.querySelector<HTMLElement>('#scroller')!;
    Object.defineProperty(scroller, 'scrollWidth', { value: 800 });
    Object.defineProperty(scroller, 'clientWidth', { value: 360 });

    for (const id of ['field', 'off', 'row']) drag(panel.querySelector(`#${id}`)!, [-60, -120]);

    expect(select).not.toHaveBeenCalled();

    scroller.scrollLeft = 440;
    drag(panel.querySelector('#row')!, [-60, -120]);

    expect(select).toHaveBeenCalledTimes(1);
  });

  it('cancels on a second finger', () => {
    const { content, select, surface } = family('one');

    press(content, 200, 'touch');
    move(content, 140);
    content.dispatchEvent(pointer('pointerdown', 300, 'touch', 2));
    move(content, 60);
    lift(content, 60);

    expect(select).not.toHaveBeenCalled();
    expect(surface.style.translate).toBe('');
  });

  it('returns to rest when the request is cancelled', () => {
    const { content, select, surface } = family('one', false);

    drag(content, [-60, -120]);

    expect(select).toHaveBeenCalledTimes(1);
    expect(surface.style.translate).toBe('');
  });

  it('swallows the click a swipe releases, and keeps a click from the keyboard', () => {
    const { content } = family('one');
    const button = document.createElement('button');
    content.append(button);
    const clicked = vi.fn();
    button.addEventListener('click', clicked);

    drag(button, [-60, -120]);
    button.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }));
    button.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));
    button.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));

    expect(clicked).toHaveBeenCalledTimes(2);
  });

  it('turns the directions around right to left', () => {
    const { content, select, surface } = family('two');
    surface.style.direction = 'rtl';

    drag(content, [-60, -120]);

    expect(select.mock.calls[0]![0]).toBe('one');
  });

  it('moves nothing under reduced motion, and still selects', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('reduce') }));
    const { content, select, surface } = family('one');

    press(content, 200, 'touch');
    move(content, 140);

    expect(surface.style.translate).toBe('');

    lift(content, 80);

    expect(select.mock.calls[0]![0]).toBe('two');
  });

  it('marks its surfaces while attached, and only then', () => {
    const { content, detach, select, surface } = family('one');

    expect(surface.hasAttribute('data-swipe-surface')).toBe(true);

    detach();
    drag(content, [-60, -120]);

    expect(surface.hasAttribute('data-swipe-surface')).toBe(false);
    expect(select).not.toHaveBeenCalled();
  });
});

describe('the arithmetic of a swipe', () => {
  it('decides its axis after ten pixels, horizontal under thirty degrees', () => {
    expect(tabsSwipeAxis(6, 6)).toBe('pending');
    expect(tabsSwipeAxis(-12, 4)).toBe('horizontal');
    expect(tabsSwipeAxis(12, 8)).toBe('vertical');
    expect(tabsSwipeAxis(10, 10)).toBe('vertical');
  });

  it('follows the finger up to the width, and resists past the ends', () => {
    expect(tabsSwipeOffset(-120, 360, true)).toBe(-120);
    expect(tabsSwipeOffset(-500, 360, true)).toBe(-360);
    expect(tabsSwipeOffset(90, 360, false)).toBe(30);
    expect(tabsSwipeOffset(-600, 360, false)).toBe(-54);
  });

  it('commits past a quarter of the width, or fast after thirty pixels', () => {
    expect(tabsSwipeCommits(-91, 0, 360)).toBe(true);
    expect(tabsSwipeCommits(-89, 0, 360)).toBe(false);
    expect(tabsSwipeCommits(-50, -0.5, 360)).toBe(true);
    expect(tabsSwipeCommits(-50, -0.1, 360)).toBe(false);
    expect(tabsSwipeCommits(-29, -2, 360)).toBe(false);
    expect(tabsSwipeCommits(-50, 0.5, 360)).toBe(false);
  });

  it('measures the speed over the last hundred milliseconds', () => {
    const samples = [
      { time: 0, x: 300 },
      { time: 100, x: 280 },
      { time: 150, x: 260 },
      { time: 200, x: 230 },
    ];

    expect(tabsSwipeSpeed(samples, 200)).toBe(-0.5);
    expect(tabsSwipeSpeed(samples, 400)).toBe(0);
  });

  it('finds the next enabled tab either way, with no wrapping', () => {
    const tabs = buttons();

    expect(tabsSwipeNeighbour(tabs, 'two', 1)?.dataset['value']).toBe('four');
    expect(tabsSwipeNeighbour(tabs, 'four', -1)?.dataset['value']).toBe('two');
    expect(tabsSwipeNeighbour(tabs, 'four', 1)).toBeNull();
    expect(tabsSwipeNeighbour(tabs, 'one', -1)).toBeNull();
    expect(tabsSwipeNeighbour(tabs, undefined, 1)).toBeNull();
  });
});

/** Four tabs, the third disabled, and a panel 360 pixels wide at 20 pixels from the left. */
function family(value: string, accepts = true) {
  const tabs = buttons();
  const surface = document.createElement('div');
  const panel = document.createElement('div');
  const content = document.createElement('p');
  panel.append(content);
  surface.append(panel);
  document.body.append(...tabs, surface);
  surface.getBoundingClientRect = () =>
    ({ left: 20, top: 100, width: 360, height: 400, right: 380, bottom: 500 }) as DOMRect;

  const select = vi.fn<(next: string, event: PointerEvent) => boolean>(() => accepts);
  const handle = createTabsSwipe({
    marker: () => null,
    select,
    tabs: () => tabs,
    value: () => value,
  });
  handles.push(handle);
  const detach = handle.attach(surface);

  return { content, detach, panel, select, surface };
}

function buttons(): HTMLElement[] {
  return ['one', 'two', 'three', 'four'].map((value) => {
    const tab = document.createElement('button');
    tab.dataset['value'] = value;
    tab.disabled = value === 'three';
    return tab;
  });
}

function drag(target: Element, steps: number[], kind = 'touch', from = 200) {
  press(target, from, kind);
  for (const step of steps) move(target, from + step);
  lift(target, from + steps.at(-1)!);
}

function press(target: Element, x: number, kind: string) {
  target.dispatchEvent(pointer('pointerdown', x, kind));
}

function move(target: Element, x: number, y = 300) {
  target.dispatchEvent(pointer('pointermove', x, 'touch', 1, y));
}

function lift(target: Element, x: number, y = 300) {
  target.dispatchEvent(pointer('pointerup', x, 'touch', 1, y));
}

function pointer(type: string, x: number, kind: string, id = 1, y = 300) {
  return new PointerEvent(type, {
    bubbles: true,
    clientX: x,
    clientY: y,
    isPrimary: id === 1,
    pointerId: id,
    pointerType: kind,
  });
}
