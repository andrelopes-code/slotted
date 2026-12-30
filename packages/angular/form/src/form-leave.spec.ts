import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { CanDeactivateFn } from '@angular/router';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { SlForm } from './form';
import { canLeaveForm } from './form-leave';

@Component({
  standalone: true,
  imports: [SlForm],
  template: `<form slForm guardUnsaved (formSubmit)="submit($event)">
    <label>Customer name <input name="customer" value="Northwind Traders" /></label>
    <label>Credit limit <input name="limit" value="5000" /></label>
  </form>`,
})
class Host {
  save: () => Promise<void> = () => Promise.resolve();

  submit(event: { pending: (work: Promise<void>) => void }) {
    event.pending(this.save());
  }
}

/* The layer is `entering` for one real frame before it reads as open. */
const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));

function edit(fixture: { nativeElement: HTMLElement }, name: string, value: string) {
  const input = fixture.nativeElement.querySelector<HTMLInputElement>(`[name="${name}"]`)!;

  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

async function settle() {
  TestBed.tick();
  await frame();
  TestBed.tick();
}

const dialog = () => document.querySelector<HTMLElement>('[role="alertdialog"]');
const button = (name: string) =>
  Array.from(dialog()?.querySelectorAll('button') ?? []).find(
    (b) => b.textContent?.trim() === name,
  )!;

function leaveRoute(): boolean | Promise<boolean> {
  return TestBed.runInInjectionContext(() => (canLeaveForm satisfies CanDeactivateFn<unknown>)());
}

describe('SlForm leave guard', () => {
  afterEach(() => {
    delete (window as { navigation?: unknown }).navigation;
  });

  it('lets a route go when nothing changed', () => {
    TestBed.createComponent(Host);
    TestBed.tick();

    expect(leaveRoute()).toBe(true);
  });

  it('asks before leaving the route, lists each change and keeps editing on Escape', async () => {
    const fixture = TestBed.createComponent(Host);

    TestBed.tick();
    edit(fixture, 'customer', 'Northwind Trading');
    edit(fixture, 'limit', '7500');

    const answer = leaveRoute() as Promise<boolean>;

    await settle();

    expect(dialog()?.getAttribute('aria-labelledby')).toBeTruthy();
    expect(dialog()?.textContent).toContain('2 changes are not saved.');
    expect(dialog()?.querySelector('[aria-label="Credit limit: 5000 to 7500"]')).not.toBeNull();
    expect(document.activeElement?.textContent?.trim()).toBe('Keep editing');

    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );

    await expect(answer).resolves.toBe(false);
  });

  it('saves, then leaves; a failed save stays and says so', async () => {
    const fixture = TestBed.createComponent(Host);
    const save = vi
      .fn<() => Promise<void>>()
      .mockRejectedValueOnce(new Error('503'))
      .mockResolvedValueOnce(undefined);

    fixture.componentInstance.save = save;
    TestBed.tick();
    edit(fixture, 'limit', '7500');

    const answer = leaveRoute() as Promise<boolean>;

    await settle();
    button('Save and leave').click();
    await settle();

    expect(dialog()?.querySelector('[role="alert"]')?.textContent).toContain(
      'The changes could not be saved. Try again.',
    );

    button('Save and leave').click();

    await expect(answer).resolves.toBe(true);
    expect(save).toHaveBeenCalledTimes(2);
  });

  it('holds a link the reader follows, through the Navigation API, and discards', async () => {
    const navigation = Object.assign(new EventTarget(), { navigate: vi.fn(), traverseTo: vi.fn() });

    (window as { navigation?: unknown }).navigation = navigation;

    const fixture = TestBed.createComponent(Host);

    TestBed.tick();
    edit(fixture, 'customer', '');

    const event = Object.assign(new Event('navigate', { cancelable: true }), {
      navigationType: 'push',
      destination: { url: 'https://northwind.test/orders', key: null },
      hashChange: false,
      userInitiated: true,
      sourceElement: null,
      downloadRequest: null,
    });

    navigation.dispatchEvent(event);
    await settle();

    expect(event.defaultPrevented).toBe(true);
    expect(
      dialog()?.querySelector('[aria-label="Customer name: Northwind Traders to Empty"]'),
    ).not.toBeNull();

    button('Discard changes').click();

    expect(navigation.navigate).toHaveBeenCalledWith('https://northwind.test/orders', {
      history: 'auto',
    });
    expect(leaveRoute()).toBe(true);
  });
});
