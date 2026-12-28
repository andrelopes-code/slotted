import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { ChangeReason } from '../state';
import {
  createSwipeReveal,
  SWIPE_RULE_ABOVE_PROPERTY,
  SWIPE_RULE_PROPERTY,
  SWIPE_X_PROPERTY,
} from './reveal';
import type { SwipeRevealHandle, SwipeSide } from './reveal';

/** A row of 400 pixels with two actions of 80, and nothing between them: 160 opens it. */
const ROW = 400;
const ACTION = 80;

const handles: SwipeRevealHandle[] = [];

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'requestAnimationFrame'] });
});

afterEach(() => {
  handles.splice(0).forEach((handle) => handle.destroy());
  document.body.innerHTML = '';
  vi.useRealTimers();
});

describe('createSwipeReveal', () => {
  it('takes the content with the finger, from where the axis was decided', () => {
    const { content, row } = list();

    press(content, 290);
    move(content, 280);
    expect(place(content)).toBe('0px');

    move(content, 240);
    expect(place(content)).toBe('-40px');
    expect(row.getAttribute('data-swipe')).toBe('end');
  });

  it('opens past half of the strip, and goes back short of it', async () => {
    const short = list();
    drag(short.content, 290, [280, 220]);
    await answered();
    expect(short.request).not.toHaveBeenCalled();
    expect(place(short.content)).toBe('');

    const long = list();
    drag(long.content, 290, [280, 180]);
    await answered();
    expect(long.request.mock.calls.map(([open, reason]) => [open, reason])).toEqual([
      [true, 'swipe'],
    ]);
    expect(place(long.content)).toBe('-160px');
  });

  it('opens on a fast release short of half, and closes on one the other way', async () => {
    const { content, request } = list();
    drag(content, 290, [280, 260], 10);
    await answered();
    expect(request).toHaveBeenLastCalledWith(true, 'swipe', expect.any(PointerEvent));

    drag(content, 200, [220, 240], 10);
    await answered();
    expect(request).toHaveBeenLastCalledWith(false, 'swipe', expect.any(PointerEvent));
  });

  it('goes back when the opening is refused', async () => {
    const { content, row } = list({ accepts: false });

    drag(content, 290, [280, 180]);
    await answered();

    expect(place(content)).toBe('');
    vi.runAllTimers();
    expect(row.hasAttribute('data-swipe')).toBe(false);
    expect(content.getAttribute('style')).toBe('');
  });

  it('leaves a mouse, a vertical move, the other side and the edge of the screen alone', () => {
    const { content, row } = list({ side: 'start' });

    press(content, 200, { kind: 'mouse' });
    move(content, 300, { kind: 'mouse' });
    lift(content, 300, { kind: 'mouse' });
    press(content, 200);
    move(content, 210, { y: 360 });
    move(content, 300, { y: 360 });
    lift(content, 300);
    press(content, 200);
    move(content, 150);
    lift(content, 150);
    press(content, 10);
    move(content, 90);
    lift(content, 90);

    expect(row.hasAttribute('data-swipe')).toBe(false);
  });

  it.each(['data-disabled', 'data-loading'])('does not start on a row with %s', (name) => {
    const { content, row } = list();
    row.setAttribute(name, '');

    drag(content, 290, [280, 180]);

    expect(row.hasAttribute('data-swipe')).toBe(false);
  });

  it('mirrors right to left', async () => {
    const { content } = list({ rtl: true });

    drag(content, 100, [120, 220]);
    await answered();

    expect(place(content)).toBe('160px');
  });

  it('gives a little past the strip, and no more', () => {
    const { content } = list();

    press(content, 380);
    move(content, 370);
    move(content, 30);

    const x = Number.parseFloat(place(content));
    expect(x).toBeLessThan(-160);
    expect(x).toBeGreaterThan(-208);
  });

  it('keeps the actions at one distance from the content, on the way and past open', () => {
    const { actions, content } = list({ full: true });

    press(content, 380);
    move(content, 370);
    move(content, 290);
    expect(actions.map(place)).toEqual(['80px', '80px']);

    move(content, 210);
    expect(actions.map(place)).toEqual(['0px', '0px']);

    move(content, 170);
    expect(actions.map(place)).toEqual(['-40px', '-40px']);
  });

  it('takes the rules around the row away with the pull, and leaves no trace of it', async () => {
    const { content, row } = list();
    const below = document.createElement('div');
    row.after(below);
    const rules = () => [
      row.style.getPropertyValue(SWIPE_RULE_PROPERTY),
      below.style.getPropertyValue(SWIPE_RULE_ABOVE_PROPERTY),
    ];

    press(content, 290);
    move(content, 280);
    move(content, 240);
    expect(rules()).toEqual(['0.75', '0.75']);

    move(content, 60);
    expect(rules()).toEqual(['0', '0']);

    move(content, 290);
    lift(content, 290);
    await answered();
    expect(rules()).toEqual(['', '']);
  });

  it('leaves the rule of the next row to that row, which may be opening as this one closes', async () => {
    const first = list();
    const next = list();
    first.handle.sync(true);

    first.handle.sync(false);
    press(next.content, 290);
    move(next.content, 280);
    move(next.content, 120);
    await answered(1000);

    expect(next.row.style.getPropertyValue(SWIPE_RULE_PROPERTY)).toBe('0');
  });

  it('writes the place of a number, which is no element', () => {
    const { content, row } = list();
    row.dataset['marker'] = 'number';

    press(content, 290);
    move(content, 280);
    move(content, 240);

    expect(row.style.getPropertyValue(SWIPE_X_PROPERTY)).toBe('-40px');
  });

  it('runs the outermost action on a full swipe, and never by speed', async () => {
    const { actions, content, pressed } = list({ full: true });

    drag(content, 390, [370, 250], 5);
    await answered();
    expect(pressed).toEqual([]);

    press(content, 380);
    move(content, 370);
    move(content, 100);
    expect(actions[1]!.hasAttribute('data-armed')).toBe(true);

    lift(content, 100);
    await answered();
    expect(pressed).toEqual(['delete']);
  });

  it('runs nothing when the outermost action is disabled', async () => {
    const { actions, content, pressed } = list({ full: true });
    (actions[1] as HTMLButtonElement).disabled = true;

    drag(content, 390, [370, 20]);
    await answered();

    expect(pressed).toEqual([]);
    expect(place(content)).toBe('-160px');
  });

  it('disarms when the finger comes back, and not on a tremble', () => {
    const { actions, content } = list({ full: true });

    press(content, 380);
    move(content, 370);
    move(content, 125);
    expect(actions[1]!.hasAttribute('data-armed')).toBe(true);
    move(content, 135);
    expect(actions[1]!.hasAttribute('data-armed')).toBe(true);
    move(content, 150);
    expect(actions[1]!.hasAttribute('data-armed')).toBe(false);
  });

  it('closes on an action, after its handler', async () => {
    const { actions, pressed, request } = list({ open: true });

    actions[0]!.click();
    await answered();

    expect(pressed).toEqual(['archive']);
    expect(request).toHaveBeenLastCalledWith(false, 'select', expect.any(MouseEvent));
  });

  it('closes on a press on its content, which reaches nothing else', () => {
    const { content, request } = list({ open: true });
    const onContent = vi.fn();
    content.addEventListener('click', onContent);

    content.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));

    expect(onContent).not.toHaveBeenCalled();
    expect(request).toHaveBeenLastCalledWith(false, 'outsidePress', expect.any(MouseEvent));
  });

  it('closes on a press outside, a scroll and Escape, once open', () => {
    const { request, row } = list({ open: true, accepts: false });

    document.body.dispatchEvent(pointer('pointerdown', 10));
    vi.spyOn(row, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 60, ROW, 50));
    document.dispatchEvent(new Event('scroll'));
    document.body.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }));

    expect(request.mock.calls.map(([, reason]) => reason)).toEqual([
      'outsidePress',
      'scroll',
      'escape',
    ]);
  });

  it('leaves Escape to whatever already answered it', () => {
    const { content, request } = list({ open: true });
    content.addEventListener('keydown', (event) => event.preventDefault());

    content.dispatchEvent(
      new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' }),
    );

    expect(request).not.toHaveBeenCalled();
  });

  it('hands focus back to the content when the strip closes', () => {
    const { actions, content, handle } = list({ open: true });
    actions[0]!.focus();

    handle.sync(false);

    expect(document.activeElement).toBe(content);
  });

  it('removes a row after it has left, once', () => {
    const { actions, content, panel, pressed } = list({ open: true, removes: true });
    panel.style.setProperty('--_swipe-duration', '700ms');

    actions[1]!.click();
    actions[1]!.click();
    expect(pressed).toEqual([]);
    expect(place(content)).toBe('-400px');

    vi.advanceTimersByTime(700);
    expect(pressed).toEqual(['delete']);
  });

  it('brings back a row the application kept', () => {
    const { actions, content, row } = list({ open: true, removes: true });

    actions[1]!.click();
    vi.runAllTimers();

    expect(row.hasAttribute('data-swipe')).toBe(false);
    expect(content.getAttribute('style')).toBe('');
  });

  it('takes a thumb that draws an arc, and leaves a steeper move to the page', () => {
    const arc = list();
    press(arc.content, 300);
    move(arc.content, 280, { y: 315 });
    move(arc.content, 200, { y: 370 });
    expect(place(arc.content)).toBe('-90px');

    const steep = list();
    press(steep.content, 300);
    move(steep.content, 288, { y: 315 });
    move(steep.content, 200, { y: 330 });
    expect(steep.row.hasAttribute('data-swipe')).toBe(false);
  });

  it('keeps the finger from the browser from its first move sideways', () => {
    const { content } = list();
    press(content, 300);
    expect(touchMove(content, 296, 301)).toBe(true);

    move(content, 280);
    expect(touchMove(content, 270, 340)).toBe(true);
    lift(content, 270);

    press(content, 300);
    expect(touchMove(content, 298, 320)).toBe(false);
  });

  it('answers at once a swipe to the other side of a row that is closing', async () => {
    const { content, panel, row } = list();
    panel.style.setProperty('--_swipe-duration', '700ms');
    const start = second(row);
    drag(content, 290, [280, 240]);
    await answered(10);
    expect(row.getAttribute('data-swipe')).toBe('end');

    press(content, 110);
    move(content, 120);
    move(content, 180);

    expect(row.getAttribute('data-swipe')).toBe('start');
    expect(place(content)).toBe('60px');
    start.destroy();
  });

  it('opens from where the browser took the finger away', async () => {
    const { content, request } = list();

    press(content, 290);
    move(content, 280);
    move(content, 160);
    content.dispatchEvent(pointer('pointercancel', 160));
    await answered();

    expect(request).toHaveBeenLastCalledWith(true, 'swipe', expect.any(PointerEvent));
  });

  it('keeps its actions when a row that was closing is pulled again', async () => {
    const { content, panel, row } = list();
    panel.style.setProperty('--_swipe-duration', '700ms');
    drag(content, 290, [280, 240]);
    await answered(300);

    press(content, 290);
    move(content, 280);
    move(content, 200);
    await answered(1000);

    expect(row.getAttribute('data-swipe')).toBe('end');
    expect(place(content)).not.toBe('');
  });

  it('is under the finger from the first move of a quick pull', () => {
    const { content } = list();

    press(content, 300);
    move(content, 230);

    expect(place(content)).toBe('-60px');
  });

  it('goes on to the other side when the finger comes back past the start', () => {
    const { content, row } = list();
    const start = second(row);

    press(content, 200);
    move(content, 180);
    move(content, 150);
    expect(row.getAttribute('data-swipe')).toBe('end');

    for (const x of [200, 240, 270]) move(content, x);
    expect(row.getAttribute('data-swipe')).toBe('start');
    expect(Number.parseFloat(place(content))).toBeGreaterThan(20);

    for (const x of [230, 180, 150, 120]) move(content, x);
    expect(row.getAttribute('data-swipe')).toBe('end');
    start.destroy();
  });

  it('stays open when only the height of the window changes, or the page moves by a hair', () => {
    const { request, row } = list({ open: true });
    const top = vi.spyOn(row, 'getBoundingClientRect');

    window.dispatchEvent(new Event('resize'));
    top.mockReturnValue(new DOMRect(0, 4, ROW, 50));
    document.dispatchEvent(new Event('scroll'));
    expect(request).not.toHaveBeenCalled();

    top.mockReturnValue(new DOMRect(0, 20, ROW, 50));
    document.dispatchEvent(new Event('scroll'));
    expect(request).toHaveBeenLastCalledWith(false, 'scroll', expect.any(Event));
  });

  it('waits for a binding that answers later than a microtask', async () => {
    const { content, handle, panel, request } = list();
    panel.style.setProperty('--_swipe-duration', '700ms');
    request.mockImplementation((next) => setTimeout(() => handle.sync(next), 4));

    drag(content, 290, [280, 180]);
    const places: string[] = [];
    for (let index = 0; index < 20; index += 1) {
      await answered(5);
      places.push(place(content));
    }

    expect(new Set(places)).toEqual(new Set(['-160px']));
  });

  it('returns to where it was on a second finger', () => {
    const { content, request } = list();

    press(content, 290);
    move(content, 280);
    move(content, 180);
    content.dispatchEvent(pointer('pointerdown', 200, { id: 2 }));
    lift(content, 180);

    expect(request).not.toHaveBeenCalled();
    expect(place(content)).toBe('0px');
  });
});

interface ListOptions {
  accepts?: boolean;
  full?: boolean;
  open?: boolean;
  removes?: boolean;
  rtl?: boolean;
  side?: SwipeSide;
}

function list(options: ListOptions = {}) {
  const { accepts = true, full = false, open = false, side = 'end' } = options;
  const row = document.createElement('li');
  row.dataset['ui'] = 'list-item';
  if (options.rtl === true) row.style.direction = 'rtl';
  row.innerHTML =
    '<button data-part="content">Order</button><div data-part="swipe">' +
    '<button data-part="swipe-action">archive</button>' +
    '<button data-part="swipe-action">delete</button></div>';
  document.body.append(row);

  const content = row.querySelector<HTMLElement>('[data-part="content"]')!;
  const panel = row.querySelector<HTMLElement>('[data-part="swipe"]')!;
  const actions = [...panel.querySelectorAll<HTMLElement>('[data-part="swipe-action"]')];
  sizes(row, { clientWidth: ROW });
  const start = options.rtl === true;
  sizes(panel, { offsetLeft: start ? 0 : ROW - ACTION * actions.length });
  actions.forEach((action, index) => {
    const place = start ? actions.length - 1 - index : index;
    sizes(action, { offsetLeft: ACTION * place, offsetWidth: ACTION });
  });
  if (options.removes === true) actions[1]!.dataset['removes'] = '';

  const pressed: string[] = [];
  panel.addEventListener('click', (event) => pressed.push((event.target as Element).textContent));

  const request = vi.fn<(next: boolean, reason: ChangeReason, source: Event) => void>((next) => {
    if (accepts) handle.sync(next);
  });
  const handle = createSwipeReveal({ row, panel, side, open, fullSwipe: () => full, request });
  handles.push(handle);

  return { actions, content, handle, panel, pressed, request, row };
}

function sizes(element: HTMLElement, values: Record<string, number>) {
  for (const [name, value] of Object.entries(values))
    Object.defineProperty(element, name, { configurable: true, value });
}

/** A release asks after the next frame, and is answered in a microtask. */
async function answered(time = 100) {
  await vi.advanceTimersByTimeAsync(time);
}

function place(element: HTMLElement): string {
  return element.style.translate;
}

/** The strip of the other side of a row. */
function second(row: HTMLElement): SwipeRevealHandle {
  const panel = document.createElement('div');
  panel.dataset['part'] = 'swipe';
  panel.innerHTML = '<button data-part="swipe-action">read</button>';
  row.append(panel);
  sizes(panel.firstElementChild as HTMLElement, { offsetLeft: 0, offsetWidth: ACTION });

  return createSwipeReveal({
    row,
    panel,
    side: 'start',
    open: false,
    fullSwipe: () => false,
    request: () => undefined,
  });
}

/** Whether the row took the move from the browser. */
function touchMove(target: Element, x: number, y: number): boolean {
  const event = new Event('touchmove', { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'touches', { value: [{ clientX: x, clientY: y }] });
  target.dispatchEvent(event);

  return event.defaultPrevented;
}

let clock = 1000;

/** `pace` is the milliseconds between two moves. */
function drag(target: Element, from: number, to: number[], pace = 400) {
  press(target, from);
  for (const x of to) {
    clock += pace;
    move(target, x);
  }
  clock += pace > 100 ? pace : 1;
  lift(target, to.at(-1)!);
}

interface PointerOptions {
  id?: number;
  kind?: string;
  y?: number;
}

function press(target: Element, x: number, options?: PointerOptions) {
  target.dispatchEvent(pointer('pointerdown', x, options));
}

function move(target: Element, x: number, options?: PointerOptions) {
  target.dispatchEvent(pointer('pointermove', x, options));
}

function lift(target: Element, x: number, options?: PointerOptions) {
  target.dispatchEvent(pointer('pointerup', x, options));
}

function pointer(type: string, x: number, options: PointerOptions = {}) {
  const { id = 1, kind = 'touch', y = 300 } = options;
  const event = new PointerEvent(type, {
    bubbles: true,
    clientX: x,
    clientY: y,
    isPrimary: id === 1,
    pointerId: id,
    pointerType: kind,
  });
  Object.defineProperty(event, 'timeStamp', { value: clock });

  return event;
}
