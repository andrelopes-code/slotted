import { Component, input, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ChangeRequest } from '@slotted/core/state';
import { cdp, page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SlTabs } from './tabs';
import { SlTab, SlTabList, SlTabPanel } from './tabs-parts';

type Request = ChangeRequest<string | undefined>;

const VALUES = ['one', 'two', 'three', 'four'] as const;

/** Four tabs, the third disabled, over panels 360 pixels wide, on a page that scrolls. */
@Component({
  standalone: true,
  imports: [SlTabs, SlTabList, SlTab, SlTabPanel],
  template: `
    <div [style.padding-inline.px]="inset()" style="padding-block-end: 2000px">
      <div
        slTabs
        style="width: 360px"
        [defaultValue]="start()"
        [swipeable]="swipeable()"
        (valueChangeRequest)="changed($event)"
      >
        <div slTabList aria-label="Sections">
          @for (value of values; track value) {
            <button slTab [value]="value" [disabled]="value === 'three'">{{ value }}</button>
          }
        </div>
        @for (value of values; track value) {
          <div slTabPanel [value]="value">
            <div style="min-height: 320px">
              <p style="height: 120px; margin: 0">Panel {{ value }}</p>
              <div data-testid="table" style="overflow-x: auto; width: 300px">
                <div style="height: 80px; width: 900px">A wide table</div>
              </div>
              <div data-tabs-swipe="off" data-testid="off" style="height: 80px">A chart</div>
              <button
                data-testid="archive"
                type="button"
                style="height: 80px; width: 300px"
                (click)="pressed()"
              >
                Archive
              </button>
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
class Family {
  readonly values = VALUES;
  readonly inset = input(26);
  readonly start = input('one');
  readonly swipeable = input(true);
  readonly cancels = input(false);
  readonly requests: Request[] = [];
  readonly clicks = vi.fn();

  changed(request: Request) {
    this.requests.push(request);
    if (this.cancels()) request.cancel();
  }

  pressed() {
    this.clicks();
  }
}

/** A list in a page header, and the region it controls rendered further down. */
@Component({
  standalone: true,
  imports: [SlTabs, SlTabList, SlTab],
  template: `
    <div style="padding-block-end: 2000px; padding-inline: 26px">
      <div
        slTabs
        swipeable
        [swipeTarget]="region"
        [value]="value()"
        (valueChangeRequest)="changed($event)"
      >
        <div slTabList aria-label="Sections">
          @for (tab of values; track tab) {
            <button slTab controls="region" [value]="tab" [disabled]="tab === 'three'">
              {{ tab }}
            </button>
          }
        </div>
      </div>
      <div
        #region
        data-testid="region"
        id="region"
        style="margin-block-start: 40px; min-height: 320px; width: 360px"
      >
        <p style="height: 120px; margin: 0">Feed {{ value() }}</p>
        <div data-testid="region-table" style="overflow-x: auto; width: 300px">
          <div style="height: 80px; width: 900px">A wide table</div>
        </div>
      </div>
    </div>
  `,
})
class Header {
  readonly values = VALUES;
  readonly value = signal('one');
  readonly requests: Request[] = [];

  changed(request: Request) {
    this.requests.push(request);
    if (request.value !== undefined) this.value.set(request.value);
  }
}

beforeEach(async () => {
  await page.viewport(412, 915);
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
});

afterEach(async () => {
  TestBed.resetTestingModule();
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await cdp().send('Emulation.setEmulatedMedia', { features: [] });
  window.scrollTo(0, 0);
});

/** The twin of `tabs-swipe.browser.test.tsx` in `@slotted/react`. */
describe('a swipe on a swipeable family', () => {
  it('selects the next tab with the reason swipe, from a 120 pixel swipe at 10 degrees', async () => {
    const family = await mount();

    await swipe(start(), { dx: -120, dy: -21 });

    expect(family.requests.map((request) => request.value)).toEqual(['two']);
    expect(family.requests[0]!.reason).toBe('swipe');
    expect(selected()).toBe('two');
  });

  it('skips the disabled tab', async () => {
    const family = await mount({ start: 'two' });

    await swipe(start(), { dx: -120 });

    expect(family.requests[0]!.value).toBe('four');
  });

  it('asks for nothing to the right of the first tab, and comes back to rest', async () => {
    const family = await mount();
    const point = start();

    await swipe({ x: point.x - 150, y: point.y }, { dx: 120 });
    await settled();

    expect(family.requests).toEqual([]);
    expect(getComputedStyle(panel('one')).translate).toBe('none');
  });

  it('scrolls the page under a move at 45 degrees', async () => {
    const family = await mount();

    await swipe(start(), { dx: -120, dy: -120 });

    expect(family.requests).toEqual([]);
    expect(document.scrollingElement!.scrollTop).toBeGreaterThan(0);
  });

  it('leaves a start ten pixels from the edge of the screen to the system', async () => {
    const family = await mount({ inset: 0, start: 'two' });

    await swipe({ x: 10, y: start().y }, { dx: 120 });

    expect(family.requests).toEqual([]);
  });

  it('leaves a table that can still scroll, and an opt-out, to their content', async () => {
    const family = await mount();
    const table = shown('[data-testid="table"]');

    await swipe(leftOf(table), { dx: -120 });
    await swipe(leftOf(shown('[data-testid="off"]')), { dx: -120 });

    expect(table.scrollLeft).toBeGreaterThan(0);
    expect(family.requests).toEqual([]);
  });

  it('commits a short fast release, and settles a short slow one', async () => {
    const family = await mount();

    await swipe(start(), { dx: -50 }, { interval: 100, steps: 5 });
    await settled();

    expect(family.requests).toEqual([]);
    expect(getComputedStyle(panel('one')).translate).toBe('none');

    await swipe(start(), { dx: -50 }, { interval: 20, steps: 5 });

    expect(family.requests[0]!.value).toBe('two');
  });

  it('keeps the tab a request cancelled, and the panel comes back to rest', async () => {
    await mount({ cancels: true });

    await swipe(start(), { dx: -150 });
    await settled();

    expect(selected()).toBe('one');
    expect(getComputedStyle(panel('one')).translate).toBe('none');
  });

  it('lets no click out of a pen swipe that starts and ends on a button', async () => {
    const family = await mount();
    const clicks = vi.fn();
    window.addEventListener('click', clicks);
    const box = shown('[data-testid="archive"]').getBoundingClientRect();
    const from = { x: box.right - 20, y: box.top + box.height / 2 };

    await mouse('mousePressed', from, 'pen');
    for (let step = 1; step <= 10; step += 1) {
      await mouse('mouseMoved', { x: from.x - step * 15, y: from.y }, 'pen');
    }
    await mouse('mouseReleased', { x: from.x - 150, y: from.y }, 'pen');
    await frames(2);
    window.removeEventListener('click', clicks);

    expect(family.requests[0]!.value).toBe('two');
    expect(family.clicks).not.toHaveBeenCalled();
    expect(clicks).not.toHaveBeenCalled();
  });

  it('cancels on a second finger', async () => {
    const family = await mount();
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

    expect(family.requests).toEqual([]);
    expect(getComputedStyle(panel('one')).translate).toBe('none');
  });

  it('leaves a mouse drag alone', async () => {
    const family = await mount();
    const point = start();

    await mouse('mousePressed', point);
    for (let step = 1; step <= 10; step += 1) {
      await mouse('mouseMoved', { x: point.x - step * 20, y: point.y });
    }
    await mouse('mouseReleased', { x: point.x - 200, y: point.y });

    expect(family.requests).toEqual([]);
  });

  it('selects the previous tab for a swipe to the left, right to left', async () => {
    document.documentElement.dir = 'rtl';
    try {
      const family = await mount({ start: 'two' });

      await swipe(start(), { dx: -120 });

      expect(family.requests[0]!.value).toBe('one');
    } finally {
      document.documentElement.removeAttribute('dir');
    }
  });

  it('moves no panel under reduced motion, and still selects', async () => {
    await cdp().send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
    await mount();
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

  it('follows the finger with the panel and with the marker', async () => {
    await mount();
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
    const family = await mount({ swipeable: false });

    await swipe(start(), { dx: -120, dy: -21 });
    await swipe(start(), { dx: -50 }, { interval: 20, steps: 5 });
    await swipe(start(), { dx: 120 });

    expect(family.requests).toEqual([]);
    expect(getComputedStyle(panel('one')).touchAction).toBe('auto');
    expect(panel('one').hasAttribute('data-swipe-surface')).toBe(false);
  });
});

describe('a swipe target outside every panel', () => {
  it('selects, leaves a vertical move to the page and a table to its content', async () => {
    const fixture = TestBed.createComponent(Header);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    await frames(3);
    const header = fixture.componentInstance;
    const region = shown('[data-testid="region"]');

    await swipe(within(region.getBoundingClientRect()), { dx: -120, dy: -21 });

    expect(header.requests.map((request) => request.value)).toEqual(['two']);
    expect(header.requests[0]!.reason).toBe('swipe');

    await settled();
    await swipe(within(region.getBoundingClientRect()), { dx: -120, dy: -120 });

    expect(header.requests).toHaveLength(1);
    expect(document.scrollingElement!.scrollTop).toBeGreaterThan(0);

    window.scrollTo(0, 0);
    const table = shown('[data-testid="region-table"]');
    await swipe(leftOf(table), { dx: -120 });

    expect(header.requests).toHaveLength(1);
    expect(table.scrollLeft).toBeGreaterThan(0);
  });
});

interface Point {
  readonly x: number;
  readonly y: number;
}

interface FamilyInputs {
  readonly cancels?: boolean;
  readonly inset?: number;
  readonly start?: string;
  readonly swipeable?: boolean;
}

async function mount(inputs: FamilyInputs = {}): Promise<Family> {
  const fixture = TestBed.createComponent(Family);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.autoDetectChanges();
  await fixture.whenStable();
  await frames(3);

  return fixture.componentInstance;
}

const panels = () => [...document.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
const panel = (value: string) => panels().find((element) => element.id.endsWith(`panel-${value}`))!;
const selected = () =>
  document.querySelector('[role="tab"][aria-selected="true"]')?.textContent?.trim();
const frames = async (count: number) => {
  for (let index = 0; index < count; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
};

/** The first element matching `selector` that is on screen. */
function shown(selector: string): HTMLElement {
  return [...document.querySelectorAll<HTMLElement>(selector)].find(
    (element) => element.getClientRects().length > 0,
  )!;
}

/** Where a swipe starts on the shown panel: right of its middle, on its first paragraph. */
function start(): Point {
  return within(
    panels()
      .find((element) => !element.hidden)!
      .getBoundingClientRect(),
  );
}

function within(box: DOMRect): Point {
  return { x: box.left + box.width * 0.7, y: box.top + 60 };
}

function leftOf(element: Element): Point {
  const box = element.getBoundingClientRect();
  return { x: box.left + 220, y: box.top + box.height / 2 };
}

/**
 * The finger's path through the input pipeline: `steps` moves stamped
 * `interval` milliseconds apart, and the lift one frame after the last.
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

/** A point of the test frame, where the browser's input pipeline takes it. */
function onPage(point: Point): Point {
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  return { x: (frame?.left ?? 0) + point.x * scale, y: (frame?.top ?? 0) + point.y * scale };
}

async function touch(
  type: 'touchStart' | 'touchMove' | 'touchEnd',
  points: readonly Point[],
  timestamp?: number,
) {
  const touchPoints = points.map((point, index) => ({ id: index, ...onPage(point) }));
  await cdp().send('Input.dispatchTouchEvent', {
    touchPoints,
    type,
    ...(timestamp === undefined ? {} : { timestamp }),
  });
}

async function mouse(
  type: 'mouseMoved' | 'mousePressed' | 'mouseReleased',
  point: Point,
  pointerType: 'mouse' | 'pen' = 'mouse',
) {
  await cdp().send('Input.dispatchMouseEvent', {
    button: 'left',
    buttons: type === 'mouseReleased' ? 0 : 1,
    clickCount: 1,
    pointerType,
    type,
    ...onPage(point),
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
