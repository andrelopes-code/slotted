import { act, render } from '@testing-library/react';
import { useState } from 'react';
import { cdp } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { List } from '../list';
import type { ListVariant } from '../list';
import { Tab, TabList, TabPanel, Tabs } from '../tabs';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemButton,
  ListItemLabel,
  ListItemSwipe,
  ListItemSwipeAction,
} from '.';

afterEach(() => {
  window.scrollTo(0, 0);
});

describe('a swipe on a row', () => {
  it('opens the strip, and each action stands whole inside the row', async () => {
    const { row } = draw(<Orders />);

    await swipe(row('one'), -120);
    await settled();

    const box = row('one').getBoundingClientRect();
    const [archive, remove] = actions(row('one')).map((each) => each.getBoundingClientRect());
    expect(content(row('one')).getBoundingClientRect().right).toBeLessThanOrEqual(archive!.left);
    const air = remove!.left - archive!.right;
    expect(air).toBeGreaterThan(0);
    expect(box.right - remove!.right).toBeCloseTo(air, 1);
    expect(archive!.top - box.top).toBeCloseTo(air, 1);
    expect(box.bottom - archive!.bottom).toBeCloseTo(air, 1);
  });

  it('keeps the actions at one distance from the content, at their full size', async () => {
    const { row } = draw(<Orders />);
    const point = middle(row('one'));

    const whole = actions(row('one'))[0]!.offsetWidth;
    const airs: number[] = [];

    await touch('touchStart', point);
    for (const x of [20, 40, 70, 160, 240]) {
      await touch('touchMove', { x: point.x - x, y: point.y });
      await frames(1);
      const face = row('one').querySelector('[data-part="actions"]')!.getBoundingClientRect();
      const first = actions(row('one'))[0]!.getBoundingClientRect();
      airs.push(first.left - face.right);
      expect(first.width).toBeCloseTo(whole, 1);
    }
    await touch('touchEnd');

    expect(Math.max(...airs) - Math.min(...airs)).toBeLessThan(0.6);
    expect(Math.min(...airs)).toBeGreaterThan(0);
  });

  it('takes the two rules around the row away, and brings them back', async () => {
    const { row } = draw(<Orders />);
    const rules = () => [row('two'), row('three')].map((each) => getComputedStyle(each).boxShadow);
    const resting = rules();

    await swipe(row('two'), -120);
    await settled();
    expect(rules().map(clear)).toEqual([true, true]);

    await tap(content(row('one')));
    await settled();
    expect(rules()).toEqual(resting);
    expect(resting.map(clear)).toEqual([false, false]);
  });

  it('presses the action under a tap, and closes', async () => {
    const onArchive = vi.fn();
    const { row } = draw(<Orders onArchive={onArchive} />);
    await swipe(row('one'), -120);
    await settled();

    await tap(actions(row('one'))[0]!);
    await settled();

    expect(onArchive).toHaveBeenCalledTimes(1);
    expect(row('one').hasAttribute('data-swipe')).toBe(false);
  });

  it('closes on a tap on the row, which does not press it, and on a tap outside', async () => {
    const onPress = vi.fn();
    const { row } = draw(<Orders onPress={onPress} />);
    await swipe(row('one'), -120);
    await settled();

    await tap(content(row('one')), 0.8);
    await settled();
    expect(onPress).not.toHaveBeenCalled();
    expect(row('one').hasAttribute('data-swipe')).toBe(false);

    await swipe(row('one'), -120);
    await settled();
    await tap(content(row('three')));
    await settled();
    expect(row('one').hasAttribute('data-swipe')).toBe(false);
  });

  it('keeps one row open', async () => {
    const { row } = draw(<Orders />);
    await swipe(row('one'), -120);
    await settled();

    await swipe(row('two'), -120);
    await settled();

    expect(row('one').hasAttribute('data-swipe')).toBe(false);
    expect(row('two').getAttribute('data-swipe')).toBe('end');
  });

  it('scrolls the page under a vertical move, and closes with it', async () => {
    const { row } = draw(
      <div style={{ blockSize: '4000px' }}>
        <Orders />
      </div>,
    );
    await swipe(row('one'), -120);
    await settled();
    expect(row('one').getAttribute('data-swipe')).toBe('end');

    window.scrollTo(0, 60);
    await settled();

    expect(row('one').hasAttribute('data-swipe')).toBe(false);
    expect(getComputedStyle(row('one')).touchAction).toBe('pan-y pinch-zoom');
  });

  it('does nothing for a mouse', async () => {
    const { row } = draw(<Orders />);
    const point = middle(row('one'));

    await mouse('mousePressed', point);
    for (const x of [30, 60, 120]) await mouse('mouseMoved', { x: point.x - x, y: point.y });
    await mouse('mouseReleased', { x: point.x - 120, y: point.y });

    expect(row('one').hasAttribute('data-swipe')).toBe(false);
  });

  it('runs the outermost action on a full swipe, and the rows below never jump', async () => {
    const { row, rows } = draw(<Orders full pace="400ms" variant="separated" />);
    const first = row('one').getBoundingClientRect().top;
    const step = row('three').getBoundingClientRect().top - row('two').getBoundingClientRect().top;
    const tops: number[] = [];
    const last = row('three');
    let watching = true;
    (function watch() {
      tops.push(last.getBoundingClientRect().top);
      if (watching) requestAnimationFrame(watch);
    })();

    await swipe(row('one'), -330, 0.95);
    await vi.waitFor(() => expect(rows()).toHaveLength(2));
    await frames(2);
    watching = false;

    const moves = tops.slice(1).map((top, index) => tops[index]! - top);
    expect(row('two').getBoundingClientRect().top).toBeCloseTo(first, 0);
    expect(moves.filter((move) => move > 0).length).toBeGreaterThan(3);
    expect(Math.max(...moves)).toBeLessThan(step * 0.7);
    expect(moves.at(-1)).toBe(0);
  });

  it('is not also a swipe of the tabs around it', async () => {
    const onValueChange = vi.fn();
    const { row } = draw(
      <Tabs defaultValue="orders" onValueChange={onValueChange} swipeable>
        <TabList aria-label="Sections">
          <Tab value="orders">Orders</Tab>
          <Tab value="returns">Returns</Tab>
        </TabList>
        <TabPanel value="orders">
          <Orders />
        </TabPanel>
        <TabPanel value="returns">None</TabPanel>
      </Tabs>,
    );

    await swipe(row('one'), -160);
    await settled();

    expect(onValueChange).not.toHaveBeenCalled();
    expect(row('one').getAttribute('data-swipe')).toBe('end');
  });

  it('keeps every word readable in forced colors, and the armed action apart', async () => {
    const media = (features: { name: string; value: string }[]) =>
      cdp().send('Emulation.setEmulatedMedia', { features });
    await media([{ name: 'forced-colors', value: 'active' }]);

    try {
      const { row } = draw(<Orders full />);
      const point = middle(row('one'), 0.95);
      const look = (element: Element) => {
        const { backgroundColor, color, forcedColorAdjust } = getComputedStyle(element);
        return { backgroundColor, color, forcedColorAdjust };
      };

      await touch('touchStart', point);
      await touch('touchMove', { x: point.x - 120, y: point.y });
      await frames(2);
      const [archive, remove] = actions(row('one')).map(look);
      await touch('touchMove', { x: point.x - 330, y: point.y });
      await settled();
      const armed = look(actions(row('one'))[1]!);
      await touch('touchMove', { x: point.x, y: point.y });
      await touch('touchEnd');

      for (const each of [archive!, remove!, armed]) {
        /* The system draws a plate behind a word it forces, in the color the word has here. */
        expect(each.forcedColorAdjust).toBe('none');
        expect(each.color).not.toBe(each.backgroundColor);
      }
      expect(archive).toEqual(remove);
      expect(armed.backgroundColor).not.toBe(remove!.backgroundColor);
    } finally {
      await media([]);
    }
  });

  it('keeps a closed strip out of the tab order and out of sight', () => {
    const { row } = draw(<Orders />);
    const [archive] = actions(row('one'));

    archive!.focus();

    expect(document.activeElement).not.toBe(archive);
    expect(getComputedStyle(archive!).visibility).toBe('hidden');
  });
});

interface OrdersProps {
  full?: boolean;
  /** How long the row takes to leave; the page of the tests asks for no motion. */
  pace?: string;
  onArchive?: () => void;
  onPress?: () => void;
  variant?: ListVariant;
}

function Orders({ full = false, onArchive, onPress, pace, variant = 'ruled' }: OrdersProps) {
  const [orders, setOrders] = useState(['one', 'two', 'three']);
  const motion = pace === undefined ? {} : { '--slotted-list-item-swipe-duration': pace };

  return (
    <div style={{ inlineSize: '360px', ...motion }}>
      <List variant={variant}>
        {orders.map((order) => (
          <ListItem data-order={order} key={order}>
            <ListItemButton onClick={onPress}>
              <ListItemBody>
                <ListItemLabel>Order {order}</ListItemLabel>
              </ListItemBody>
            </ListItemButton>
            <ListItemActions>
              <button type="button">More</button>
            </ListItemActions>
            <ListItemSwipe fullSwipe={full}>
              <ListItemSwipeAction onClick={onArchive}>Archive</ListItemSwipeAction>
              <ListItemSwipeAction
                onClick={() => setOrders((all) => all.filter((each) => each !== order))}
                removes
                tone="danger"
              >
                Delete
              </ListItemSwipeAction>
            </ListItemSwipe>
          </ListItem>
        ))}
      </List>
    </div>
  );
}

function draw(element: React.ReactElement) {
  const { container } = render(element);
  const rows = () => [...container.querySelectorAll<HTMLElement>('li')];

  return {
    row: (name: string) => container.querySelector<HTMLElement>(`[data-order="${name}"]`)!,
    rows,
  };
}

function content(row: HTMLElement): HTMLElement {
  return row.querySelector<HTMLElement>(':scope > [data-part="content"]')!;
}

function actions(row: HTMLElement): HTMLElement[] {
  return [...row.querySelectorAll<HTMLElement>('[data-part="swipe-action"]')];
}

/** Whether the first shadow of a row, its rule, has no color. */
function clear(shadow: string): boolean {
  return /^(rgba\(0, 0, 0, 0\)|color\(srgb [\d. ]+ \/ 0\))/.test(shadow);
}

interface Point {
  x: number;
  y: number;
}

function middle(element: Element, share = 0.7): Point {
  const box = element.getBoundingClientRect();

  return { x: box.left + box.width * share, y: box.top + box.height / 2 };
}

/** A slow swipe: its release has no speed, so the distance decides. */
async function swipe(row: HTMLElement, dx: number, share = 0.7) {
  const from = middle(row, share);
  const origin = Date.now() / 1000;

  await touch('touchStart', from, origin);
  for (let step = 1; step <= 8; step += 1)
    await touch('touchMove', { x: from.x + (dx * step) / 8, y: from.y }, origin + step * 0.016);
  await touch('touchEnd', undefined, origin + 0.4);
  await frames(2);
}

async function tap(element: Element, share = 0.5) {
  const point = middle(element, share);
  await touch('touchStart', point);
  await touch('touchEnd');
  await frames(2);
}

async function touch(
  type: 'touchStart' | 'touchMove' | 'touchEnd',
  point?: Point,
  timestamp?: number,
) {
  const frame = window.frameElement?.getBoundingClientRect();
  const x = (frame?.left ?? 0) + (point?.x ?? 0);
  const y = (frame?.top ?? 0) + (point?.y ?? 0);

  await act(async () => {
    await cdp().send('Input.dispatchTouchEvent', {
      touchPoints: point === undefined ? [] : [{ id: 0, x, y }],
      type,
      ...(timestamp === undefined ? {} : { timestamp }),
    });
  });
}

async function mouse(type: 'mouseMoved' | 'mousePressed' | 'mouseReleased', point: Point) {
  const frame = window.frameElement?.getBoundingClientRect();
  await cdp().send('Input.dispatchMouseEvent', {
    button: 'left',
    buttons: type === 'mouseReleased' ? 0 : 1,
    clickCount: 1,
    type,
    x: (frame?.left ?? 0) + point.x,
    y: (frame?.top ?? 0) + point.y,
  });
}

async function frames(count: number) {
  for (let index = 0; index < count; index += 1)
    await new Promise((resolve) => {
      requestAnimationFrame(resolve);
    });
}

/** The release has landed, and a strip that closes has left the row. */
async function settled() {
  await frames(2);
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
  await new Promise((resolve) => {
    setTimeout(resolve, 60);
  });
}
