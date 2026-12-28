import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlList } from '@slotted/angular/list';
import { cdp } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  SlListItem,
  SlListItemActions,
  SlListItemContent,
  SlListItemSwipe,
  SlListItemSwipeAction,
} from './public-api';
import type { ListItemSwipeRequest } from './public-api';

@Component({
  imports: [
    SlList,
    SlListItem,
    SlListItemActions,
    SlListItemContent,
    SlListItemSwipe,
    SlListItemSwipeAction,
  ],
  template: `
    <div style="inline-size: 360px">
      <ul slList variant="ruled">
        @for (order of orders(); track order) {
          <li slListItem [attr.data-order]="order">
            <button slListItemContent type="button">Order {{ order }}</button>
            <div slListItemActions><button type="button">More</button></div>
            <div slListItemSwipe [fullSwipe]="full()" (openChangeRequest)="asked($event)">
              <button slListItemSwipeAction (click)="archived.set(order)">Archive</button>
              <button slListItemSwipeAction removes tone="danger" (click)="remove(order)">
                Delete
              </button>
            </div>
          </li>
        }
      </ul>
    </div>
  `,
})
class Host {
  readonly archived = signal<string | null>(null);
  readonly full = signal(false);
  readonly orders = signal(['one', 'two', 'three']);

  readonly asked = vi.fn<(request: ListItemSwipeRequest) => void>();

  remove(order: string) {
    this.orders.update((all) => all.filter((each) => each !== order));
  }
}

/** The twin of `list-item-swipe.browser.test.tsx` of `@slotted/react`: what the binding itself wires. */
describe('a swipe on a row', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('opens the strip with its reason, and one row stays open', async () => {
    const { host, row } = await mount();

    await swipe(row('one'), -120);
    await settled();
    expect(row('one').getAttribute('data-swipe')).toBe('end');
    expect(strip(row('one')).hasAttribute('inert')).toBe(false);
    expect(host.asked.mock.calls[0]![0]).toMatchObject({ reason: 'swipe', value: true });

    await swipe(row('two'), -120);
    await settled();
    expect(row('one').hasAttribute('data-swipe')).toBe(false);
    expect(strip(row('one')).hasAttribute('inert')).toBe(true);
    expect(row('two').getAttribute('data-swipe')).toBe('end');
  });

  it('goes back when the request is refused', async () => {
    const { host, row } = await mount();
    host.asked.mockImplementation((request) => request.cancel());

    await swipe(row('one'), -120);
    await settled();

    expect(row('one').hasAttribute('data-swipe')).toBe(false);
    expect(strip(row('one')).hasAttribute('inert')).toBe(true);
  });

  it('runs an action under a tap, and closes', async () => {
    const { host, row } = await mount();
    await swipe(row('one'), -120);
    await settled();

    await tap(row('one').querySelector('[data-part="swipe-action"]')!);
    await settled();

    expect(host.archived()).toBe('one');
    expect(row('one').hasAttribute('data-swipe')).toBe(false);
  });

  it('runs the outermost action on a full swipe, and the row leaves', async () => {
    const { host, row } = await mount({ full: true });

    await swipe(row('one'), -330, 0.95);
    await vi.waitFor(() => expect(host.orders()).toEqual(['two', 'three']));
    await settled();

    expect(row('one')).toBeNull();
  });
});

async function mount({ full = false } = {}) {
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.full.set(full);
  fixture.autoDetectChanges();
  await fixture.whenStable();
  const root = fixture.nativeElement as HTMLElement;

  return {
    host: fixture.componentInstance,
    row: (name: string) => root.querySelector<HTMLElement>(`[data-order="${name}"]`)!,
  };
}

function strip(row: HTMLElement): HTMLElement {
  return row.querySelector<HTMLElement>('[data-part="swipe"]')!;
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

async function tap(element: Element) {
  await touch('touchStart', middle(element, 0.5));
  await touch('touchEnd');
  await frames(2);
}

/** A touch through the browser's input pipeline, carried through the frame's scale. */
async function touch(
  type: 'touchStart' | 'touchMove' | 'touchEnd',
  point?: Point,
  timestamp?: number,
) {
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  const x = (frame?.left ?? 0) + (point?.x ?? 0) * scale;
  const y = (frame?.top ?? 0) + (point?.y ?? 0) * scale;

  await cdp().send('Input.dispatchTouchEvent', {
    touchPoints: point === undefined ? [] : [{ id: 0, x, y }],
    type,
    ...(timestamp === undefined ? {} : { timestamp }),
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
