import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { SlSelect } from './select';
import { SlSelectItem } from './select-items';

const SLOTS = ['Thursday, 8:00–12:00', 'Thursday, 13:00–17:00', 'Friday, 8:00–12:00'];

@Component({
  imports: [SlField, SlFieldLabel, SlSelect, SlSelectItem],
  template: `
    <div slField>
      <label slFieldLabel>Pickup slot</label>
      <sl-select
        placeholder="Choose a slot"
        [loading]="loading()"
        [search]="search()"
        [messages]="{ loading: 'Fetching pickup slots…' }"
      >
        @for (slot of slots(); track slot) {
          <sl-select-item [value]="slot">{{ slot }}</sl-select-item>
        }
      </sl-select>
    </div>
  `,
})
class Slots {
  readonly loading = signal(true);
  readonly search = signal(false);
  readonly slots = signal<readonly string[]>([]);
}

afterEach(async () => {
  TestBed.resetTestingModule();
  await page.viewport(412, 915);
});

/** The twin of `select-wait.browser.test.tsx` in `@slotted/react`. */
describe('a select waiting for its options', () => {
  it('draws the first answer as rows where the options will stand', async () => {
    const fixture = await open();
    const waiting = boxes(rows());

    expect(rows()).toHaveLength(3);
    expect(layer().querySelector('[data-part="empty"]')).toBeNull();
    expect(status().textContent?.trim()).toBe('Fetching pickup slots…');
    expect(status().getBoundingClientRect().height).toBeLessThanOrEqual(1);

    fixture.componentInstance.slots.set(SLOTS);
    fixture.componentInstance.loading.set(false);
    fixture.detectChanges();
    await expect.poll(() => options().length).toBe(3);
    await new Promise((resolve) => setTimeout(resolve, 300));

    expect(boxes(options())).toEqual(waiting);
    expect(rows()).toHaveLength(0);
  });

  it('keeps the options it has while the next answer travels, and rings its search field', async () => {
    const fixture = await open((host) => {
      host.slots.set(SLOTS);
      host.search.set(true);
    });

    expect(options()).toHaveLength(3);
    expect(rows()).toHaveLength(0);
    expect(layer().querySelector('[data-part="search-icon"] [data-ui="spinner"]')).not.toBeNull();

    fixture.componentInstance.loading.set(false);
    fixture.detectChanges();
    await expect
      .poll(() => layer().querySelector('[data-part="search-icon"] [data-ui="spinner"]'))
      .toBeNull();
  });
});

const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="select"][data-part="positioner"]')!;
const rows = () => [...layer().querySelectorAll<HTMLElement>('[data-part="placeholder"] > *')];
const options = () => [...layer().querySelectorAll<HTMLElement>('[role="option"]')];
const status = () => layer().querySelector<HTMLElement>('[data-part="status"]')!;
const boxes = (elements: readonly HTMLElement[]) =>
  elements.map((element) => {
    const box = element.getBoundingClientRect();
    return [Math.round(box.top), Math.round(box.height)];
  });

async function open(arrange?: (host: Slots) => void) {
  await page.viewport(1024, 844);
  const fixture = TestBed.createComponent(Slots);
  arrange?.(fixture.componentInstance);
  fixture.detectChanges();
  await fixture.whenStable();

  await userEvent.click(document.querySelector<HTMLElement>('[data-part="trigger"]')!);
  await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);
  await new Promise((resolve) => setTimeout(resolve, 300));

  return fixture;
}
