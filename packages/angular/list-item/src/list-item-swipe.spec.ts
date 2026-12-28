import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlList } from '@slotted/angular/list';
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
    <ul slList>
      @if (present()) {
        <li slListItem>
          <button slListItemContent type="button">Order SO-10482</button>
          @if (menu()) {
            <div slListItemActions><button type="button">More</button></div>
          }
          @if (swipe()) {
            <div slListItemSwipe [(open)]="open" (openChangeRequest)="asked($event)">
              <button slListItemSwipeAction tone="accent" (click)="archive()">Archive</button>
              <button slListItemSwipeAction removes tone="danger" (click)="present.set(false)">
                Delete
              </button>
            </div>
          }
        </li>
      }
    </ul>
  `,
})
class Host {
  readonly menu = signal(true);
  readonly open = signal(false);
  readonly present = signal(true);
  readonly swipe = signal(true);

  readonly archive = vi.fn();
  readonly asked = vi.fn<(request: ListItemSwipeRequest) => void>();
}

describe('slListItemSwipe', () => {
  afterEach(() => vi.restoreAllMocks());

  it('keeps a closed strip out of reach, and opens it with its state', async () => {
    const { fixture, host, row, strip } = await mount();
    expect(strip()?.hasAttribute('inert')).toBe(true);
    expect(strip()?.getAttribute('data-side')).toBe('end');
    expect(strip()?.hasAttribute('data-part-swipe')).toBe(true);

    host.open.set(true);
    await fixture.whenStable();

    expect(strip()?.hasAttribute('inert')).toBe(false);
    expect(row()?.getAttribute('data-swipe')).toBe('end');
  });

  it('runs an action by its click, and closes with the reason', async () => {
    const { action, fixture, host, strip } = await mount({ open: true });

    action('Archive').click();
    await fixture.whenStable();

    expect(host.archive).toHaveBeenCalledTimes(1);
    expect(host.asked.mock.calls[0]![0]).toMatchObject({ reason: 'select', value: false });
    expect(host.open()).toBe(false);
    expect(strip()?.hasAttribute('inert')).toBe(true);
  });

  it('stays open when the request is refused', async () => {
    const { fixture, host, strip } = await mount({ open: true });
    host.asked.mockImplementation((request) => request.cancel());

    document.body.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }));
    await fixture.whenStable();

    expect(host.asked.mock.calls[0]![0]).toMatchObject({ reason: 'escape' });
    expect(host.open()).toBe(true);
    expect(strip()?.hasAttribute('inert')).toBe(false);
  });

  it('calls the handler of a removing action when the row has left', async () => {
    const { action, fixture, host, row } = await mount({ open: true });

    action('Delete').click();
    await vi.waitFor(() => expect(host.present()).toBe(false));
    await fixture.whenStable();

    expect(row()).toBeNull();
  });

  it('writes a native button that submits nothing, with its tone', async () => {
    const { action } = await mount({ open: true });

    expect(action('Archive').getAttribute('type')).toBe('button');
    expect(action('Archive').getAttribute('data-tone')).toBe('accent');
    expect(action('Archive').hasAttribute('data-part-swipe-action')).toBe(true);
    expect(action('Delete').hasAttribute('data-removes')).toBe(true);
  });

  it('says once that a swipe has no other way to it', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await mount({ menu: false });
    await mount({ menu: false });

    expect(error).toHaveBeenCalledTimes(1);
    expect(error.mock.calls[0]![0]).toMatch(/slListItemActions/);
  });

  it('leaves the row as it was when it goes', async () => {
    const { fixture, host, row } = await mount({ open: true });
    expect(row()?.hasAttribute('data-swipe')).toBe(true);

    host.swipe.set(false);
    await fixture.whenStable();

    expect(row()?.hasAttribute('data-swipe')).toBe(false);
  });
});

async function mount({ menu = true, open = false } = {}) {
  const fixture = TestBed.createComponent(Host);
  const host = fixture.componentInstance;
  host.menu.set(menu);
  host.open.set(open);
  fixture.autoDetectChanges();
  await fixture.whenStable();

  const root = fixture.nativeElement as HTMLElement;

  return {
    action: (name: string) =>
      [...root.querySelectorAll<HTMLElement>('[data-part="swipe-action"]')].find((each) =>
        each.textContent.includes(name),
      )!,
    fixture,
    host,
    row: () => root.querySelector('[data-ui="list-item"]'),
    strip: () => root.querySelector('[data-part="swipe"]'),
  };
}
