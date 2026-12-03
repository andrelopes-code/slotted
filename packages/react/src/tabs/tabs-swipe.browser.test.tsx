import { render } from '@testing-library/react';
import { Profiler, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cdp } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Tab, TabList, TabPanel, Tabs } from './index';
import type { TabsChangeRequest } from './tabs.types';

const VALUES = ['one', 'two', 'three', 'four'] as const;

afterEach(async () => {
  await cdp().send('Emulation.setEmulatedMedia', { features: [] });
  window.scrollTo(0, 0);
});

/**
 * A horizontal list of tabs on a phone was reached only by a press on a tab:
 * a swipe on the content, which readers of native apps expect to move to the
 * adjacent tab, did nothing.
 */
describe('a swipe on a swipeable family', () => {
  it('selects the next tab with the reason swipe, from a 120 pixel swipe at 10 degrees', async () => {
    const onValueChange = vi.fn<(value: string, request: TabsChangeRequest) => void>();
    render(<Family onValueChange={onValueChange} />);

    await swipe(start(), { dx: -120, dy: -21 });

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0]![0]).toBe('two');
    expect(onValueChange.mock.calls[0]![1].reason).toBe('swipe');
    expect(selected()).toBe('two');
  });

  it('skips the disabled tab', async () => {
    const onValueChange = vi.fn();
    render(<Family defaultValue="two" onValueChange={onValueChange} />);

    await swipe(start(), { dx: -120 });

    expect(onValueChange.mock.calls[0]![0]).toBe('four');
  });

  it('asks for nothing to the right of the first tab, and comes back to rest', async () => {
    const onValueChange = vi.fn();
    render(<Family onValueChange={onValueChange} />);
    const point = start();

    await swipe({ x: point.x - 150, y: point.y }, { dx: 120 });
    await settled();

    expect(onValueChange).not.toHaveBeenCalled();
    expect(getComputedStyle(panel('one')).translate).toBe('none');
  });

  it('scrolls the page under a move at 45 degrees', async () => {
    const onValueChange = vi.fn();
    render(<Family onValueChange={onValueChange} />);

    await swipe(start(), { dx: -120, dy: -120 });

    expect(onValueChange).not.toHaveBeenCalled();
    expect(document.scrollingElement!.scrollTop).toBeGreaterThan(0);
  });

  it('leaves a start ten pixels from the edge of the screen to the system', async () => {
    const onValueChange = vi.fn();
    render(<Family defaultValue="two" inset={0} onValueChange={onValueChange} />);

    await swipe({ x: 10, y: start().y }, { dx: 120 });

    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('leaves a table that can still scroll, and an opt-out, to their content', async () => {
    const onValueChange = vi.fn();
    render(
      <Family onValueChange={onValueChange}>
        <div data-testid="table" style={{ overflowX: 'auto', width: 300 }}>
          <div style={{ height: 80, width: 900 }}>A wide table</div>
        </div>
        <div data-tabs-swipe="off" data-testid="off" style={{ height: 80 }}>
          A chart
        </div>
      </Family>,
    );
    const table = byTestId('table');

    await swipe(centerOf(table, 100), { dx: -120 });
    await swipe(centerOf(byTestId('off'), 100), { dx: -120 });

    expect(table.scrollLeft).toBeGreaterThan(0);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('commits a short fast release, and settles a short slow one', async () => {
    const onValueChange = vi.fn();
    render(<Family onValueChange={onValueChange} />);

    await swipe(start(), { dx: -50 }, { interval: 100, steps: 5 });
    await settled();

    expect(onValueChange).not.toHaveBeenCalled();
    expect(getComputedStyle(panel('one')).translate).toBe('none');

    await swipe(start(), { dx: -50 }, { interval: 20, steps: 5 });

    expect(onValueChange.mock.calls[0]![0]).toBe('two');
  });

  it('keeps the tab a request cancelled, and the panel comes back to rest', async () => {
    render(<Family onValueChange={(_value, request) => request.cancel()} />);

    await swipe(start(), { dx: -150 });
    await settled();

    expect(selected()).toBe('one');
    expect(getComputedStyle(panel('one')).translate).toBe('none');
  });

  /* A pen pressed and lifted over one button clicks, however far it moved. */
  it('lets no click out of a pen swipe that starts and ends on a button', async () => {
    const onClick = vi.fn();
    const clicks = vi.fn();
    window.addEventListener('click', clicks);
    const onValueChange = vi.fn();
    render(
      <Family onValueChange={onValueChange}>
        <button onClick={onClick} style={{ height: 80, width: 300 }} type="button">
          Archive
        </button>
      </Family>,
    );
    const box = document
      .querySelector('button[type="button"]:not([role])')!
      .getBoundingClientRect();
    const from = { x: box.right - 20, y: box.top + box.height / 2 };

    await mouse('mousePressed', from, 'pen');
    for (let step = 1; step <= 10; step += 1) {
      await mouse('mouseMoved', { x: from.x - step * 15, y: from.y }, 'pen');
    }
    await mouse('mouseReleased', { x: from.x - 150, y: from.y }, 'pen');
    await frames(2);

    window.removeEventListener('click', clicks);

    expect(onValueChange.mock.calls[0]![0]).toBe('two');
    expect(onClick).not.toHaveBeenCalled();
    expect(clicks).not.toHaveBeenCalled();
  });

  it('cancels on a second finger', async () => {
    const onValueChange = vi.fn();
    render(<Family onValueChange={onValueChange} />);
    const point = start();

    await touch('touchStart', [point]);
    for (const dx of [-20, -40, -60]) await touch('touchMove', [{ x: point.x + dx, y: point.y }]);
    await touch('touchStart', [
      { x: point.x - 60, y: point.y },
      { x: point.x - 100, y: point.y + 60 },
    ]);
    await touch('touchMove', [
      { x: point.x - 160, y: point.y },
      { x: point.x - 100, y: point.y + 60 },
    ]);
    await touch('touchEnd', []);
    await settled();

    expect(onValueChange).not.toHaveBeenCalled();
    expect(getComputedStyle(panel('one')).translate).toBe('none');
  });

  it('leaves a mouse drag alone', async () => {
    const onValueChange = vi.fn();
    render(<Family onValueChange={onValueChange} />);
    const point = start();

    await mouse('mousePressed', point);
    for (let step = 1; step <= 10; step += 1) {
      await mouse('mouseMoved', { x: point.x - step * 20, y: point.y });
    }
    await mouse('mouseReleased', { x: point.x - 200, y: point.y });

    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('selects the previous tab for a swipe to the left, right to left', async () => {
    const onValueChange = vi.fn();
    render(
      <div dir="rtl">
        <Family defaultValue="two" onValueChange={onValueChange} />
      </div>,
    );

    await swipe(start(), { dx: -120 });

    expect(onValueChange.mock.calls[0]![0]).toBe('one');
  });

  it('moves no panel under reduced motion, and still selects', async () => {
    await cdp().send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
    render(<Family />);
    const drawn = new Set<string>();
    const record = () => {
      for (const element of panels()) {
        drawn.add(getComputedStyle(element).translate);
        drawn.add(getComputedStyle(element).transform);
      }
    };
    document.addEventListener('pointermove', record);

    await swipe(start(), { dx: -150 });
    record();
    await frames(3);
    record();
    document.removeEventListener('pointermove', record);

    expect(selected()).toBe('two');
    expect([...drawn]).toEqual(['none']);
  });

  it('takes no swipe on a dialog portaled out of a panel', async () => {
    const onValueChange = vi.fn();
    render(
      <Family onValueChange={onValueChange}>
        <Portaled />
      </Family>,
    );

    await swipe(centerOf(byTestId('dialog')), { dx: -150 });

    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('renders neither Tabs nor a panel while the finger moves, only at the release', async () => {
    let renders = 0;
    render(
      <Profiler id="tabs" onRender={() => (renders += 1)}>
        <Family />
      </Profiler>,
    );
    await frames(3);
    const point = start();
    renders = 0;

    await touch('touchStart', [point]);
    for (let step = 1; step <= 12; step += 1) {
      await touch('touchMove', [{ x: point.x - step * 12, y: point.y }]);
      await frames(1);
    }
    const moving = renders;
    await touch('touchEnd', []);
    await vi.waitFor(() => expect(selected()).toBe('two'));

    expect(moving).toBe(0);
    expect(renders).toBeGreaterThan(0);
  });

  it('follows the finger with the panel and with the marker', async () => {
    render(<Family />);
    await frames(3);
    const marker = document.querySelector<HTMLElement>('[data-part="marker"]')!;
    const rest = marker.getBoundingClientRect().left;
    const point = start();

    await touch('touchStart', [point]);
    for (let step = 1; step <= 9; step += 1) {
      await touch('touchMove', [{ x: point.x - step * 10, y: point.y }]);
      await frames(1);
    }

    expect(getComputedStyle(panel('one')).translate).toBe('-90px');
    expect(marker.getBoundingClientRect().left).toBeGreaterThan(rest);

    await touch('touchEnd', []);
    await settled();

    expect(getComputedStyle(panel('two')).translate).toBe('none');
  });
});

describe('a family that is not swipeable', () => {
  it('takes no swipe, and leaves the panel its touch-action', async () => {
    const onValueChange = vi.fn();
    render(<Family onValueChange={onValueChange} swipeable={false} />);

    await swipe(start(), { dx: -120, dy: -21 });
    await swipe(start(), { dx: -50 }, { interval: 20, steps: 5 });
    await swipe(start(), { dx: 120 });

    expect(onValueChange).not.toHaveBeenCalled();
    expect(getComputedStyle(panel('one')).touchAction).toBe('auto');
    expect(panel('one').hasAttribute('data-swipe-surface')).toBe(false);
  });
});

describe('a swipe target outside every panel', () => {
  it('selects, leaves a vertical move to the page and a table to its content', async () => {
    const onValueChange = vi.fn();
    render(<Header onValueChange={onValueChange} />);
    const region = byTestId('region');

    await swipe(within(region.getBoundingClientRect()), { dx: -120, dy: -21 });

    expect(onValueChange.mock.calls[0]![0]).toBe('two');
    expect(onValueChange.mock.calls[0]![1].reason).toBe('swipe');

    await settled();
    await swipe(within(region.getBoundingClientRect()), { dx: -120, dy: -120 });

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(document.scrollingElement!.scrollTop).toBeGreaterThan(0);

    window.scrollTo(0, 0);
    const table = byTestId('region-table');
    await swipe(centerOf(table, 100), { dx: -120 });

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(table.scrollLeft).toBeGreaterThan(0);
  });
});

interface FamilyProps {
  readonly children?: ReactNode;
  readonly defaultValue?: string;
  /** The space at each side of the family, in pixels. */
  readonly inset?: number;
  readonly onValueChange?: (value: string, request: TabsChangeRequest) => void;
  readonly swipeable?: boolean;
}

/** Four tabs, the third disabled, over panels 360 pixels wide, on a page that scrolls. */
function Family({
  children,
  defaultValue = 'one',
  inset = 26,
  onValueChange,
  swipeable = true,
}: FamilyProps) {
  return (
    <div style={{ paddingBlockEnd: 2000, paddingInline: inset }}>
      <Tabs
        defaultValue={defaultValue}
        swipeable={swipeable}
        style={{ width: 360 }}
        {...(onValueChange === undefined ? {} : { onValueChange })}
      >
        <TabList aria-label="Sections">
          {VALUES.map((value) => (
            <Tab disabled={value === 'three'} key={value} value={value}>
              {value}
            </Tab>
          ))}
        </TabList>
        {VALUES.map((value) => (
          <TabPanel key={value} value={value}>
            <div style={{ minHeight: 320 }}>
              <p style={{ height: 120, margin: 0 }}>Panel {value}</p>
              {children}
            </div>
          </TabPanel>
        ))}
      </Tabs>
    </div>
  );
}

function Portaled() {
  return createPortal(
    <div
      data-testid="dialog"
      role="dialog"
      style={{ height: 200, left: 26, position: 'fixed', top: 500, width: 360 }}
    >
      A dialog
    </div>,
    document.body,
  );
}

/** A list in a page header, and the region it controls rendered further down. */
function Header({ onValueChange }: Pick<FamilyProps, 'onValueChange'>) {
  const region = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState('one');

  return (
    <div style={{ paddingBlockEnd: 2000, paddingInline: 26 }}>
      <Tabs
        onValueChange={(next, request) => {
          onValueChange?.(next, request);
          setValue(next);
        }}
        swipeTarget={region}
        swipeable
        value={value}
      >
        <TabList aria-label="Sections">
          {VALUES.map((tab) => (
            <Tab controls="region" disabled={tab === 'three'} key={tab} value={tab}>
              {tab}
            </Tab>
          ))}
        </TabList>
      </Tabs>
      <div
        data-testid="region"
        id="region"
        ref={region}
        style={{ marginBlockStart: 40, minHeight: 320, width: 360 }}
      >
        <p style={{ height: 120, margin: 0 }}>Feed {value}</p>
        <div data-testid="region-table" style={{ overflowX: 'auto', width: 300 }}>
          <div style={{ height: 80, width: 900 }}>A wide table</div>
        </div>
      </div>
    </div>
  );
}

interface Point {
  readonly x: number;
  readonly y: number;
}

const panels = () => [...document.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
const panel = (value: string) => panels().find((element) => element.id.endsWith(`panel-${value}`))!;
const selected = () => document.querySelector('[role="tab"][aria-selected="true"]')?.textContent;
const byTestId = (id: string) => document.querySelector<HTMLElement>(`[data-testid="${id}"]`)!;
const frames = async (count: number) => {
  for (let index = 0; index < count; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
};

/** Where a swipe starts on the shown panel: right of its middle, on its first paragraph. */
function start(): Point {
  const shown = panels().find((element) => !element.hidden)!;
  return within(shown.getBoundingClientRect());
}

function within(box: DOMRect | Point): Point {
  if (!('width' in box)) return box;
  return { x: box.left + box.width * 0.7, y: box.top + 60 };
}

function centerOf(element: Element, inset?: number): Point {
  const box = element.getBoundingClientRect();
  return {
    x: inset === undefined ? box.left + box.width / 2 : box.left + inset + 120,
    y: box.top + box.height / 2,
  };
}

/**
 * The finger's path through the input pipeline: `steps` moves stamped
 * `interval` milliseconds apart, and the lift one frame after the last, so the
 * release speed is the one the test states whatever the round trip takes.
 */
async function swipe(
  from: Point,
  by: { dx: number; dy?: number },
  pace = { interval: 16, steps: 12 },
) {
  const dy = by.dy ?? 0;
  const origin = Date.now() / 1000;
  const stamp = (milliseconds: number) => origin + milliseconds / 1000;

  await touch('touchStart', [from], stamp(0));
  for (let step = 1; step <= pace.steps; step += 1) {
    const share = step / pace.steps;
    const point = { x: from.x + by.dx * share, y: from.y + dy * share };
    await touch('touchMove', [point], stamp(step * pace.interval));
  }
  await touch('touchEnd', [], stamp(pace.steps * pace.interval + 16));
  await frames(2);
}

async function mouse(
  type: 'mouseMoved' | 'mousePressed' | 'mouseReleased',
  point: Point,
  pointerType: 'mouse' | 'pen' = 'mouse',
) {
  const frame = window.frameElement?.getBoundingClientRect();
  await cdp().send('Input.dispatchMouseEvent', {
    button: 'left',
    buttons: type === 'mouseReleased' ? 0 : 1,
    clickCount: 1,
    pointerType,
    type,
    x: (frame?.left ?? 0) + point.x,
    y: (frame?.top ?? 0) + point.y,
  });
}

async function touch(
  type: 'touchStart' | 'touchMove' | 'touchEnd',
  points: readonly Point[],
  timestamp?: number,
) {
  const frame = window.frameElement?.getBoundingClientRect();
  const touchPoints = points.map((point, index) => ({
    id: index,
    x: (frame?.left ?? 0) + point.x,
    y: (frame?.top ?? 0) + point.y,
  }));
  await cdp().send('Input.dispatchTouchEvent', {
    touchPoints,
    type,
    ...(timestamp === undefined ? {} : { timestamp }),
  });
}

/** Every motion of the family played out; a scroll-driven one never finishes. */
async function settled() {
  await frames(1);
  const running = document
    .getAnimations()
    .filter((animation) => animation.timeline === document.timeline);
  await Promise.allSettled(running.map((animation) => animation.finished));
  await frames(1);
}
