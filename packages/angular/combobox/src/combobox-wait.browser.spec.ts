import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { SlCombobox } from './combobox';
import { SlComboboxItem } from './combobox-items';

const CARRIERS = ['DHL Express', 'FedEx Ground', 'UPS Standard'];

@Component({
  imports: [SlCombobox, SlComboboxItem],
  template: `
    <sl-combobox
      aria-label="Carrier"
      [loading]="loading()"
      [messages]="{ loading: 'Searching carriers…' }"
    >
      @for (name of carriers(); track name) {
        <sl-combobox-item [value]="name" [label]="name" />
      }
    </sl-combobox>
  `,
})
class Carriers {
  readonly carriers = signal<readonly string[]>([]);
  readonly loading = signal(true);
}

afterEach(() => {
  TestBed.resetTestingModule();
});

/** The twin of `combobox-wait.browser.test.tsx` in `@slotted/react`. */
describe('a combobox waiting for its options', () => {
  it('draws the first answer as rows where the options will stand', async () => {
    const fixture = await open();
    const waiting = boxes(rows());
    const barStart = Math.round(
      rows()[0]!.querySelector('[data-ui="skeleton"]')!.getBoundingClientRect().left,
    );

    expect(rows()).toHaveLength(3);
    expect(layer()!.querySelector('[data-part="empty"]')).toBeNull();
    expect(status().textContent?.trim()).toBe('Searching carriers…');
    expect(status().getBoundingClientRect().height).toBeLessThanOrEqual(1);

    fixture.componentInstance.carriers.set(CARRIERS);
    fixture.componentInstance.loading.set(false);
    fixture.detectChanges();
    await expect.poll(() => options().length).toBe(3);
    await new Promise((resolve) => setTimeout(resolve, 300));

    expect(boxes(options())).toEqual(waiting);
    expect(
      Math.round(options()[0]!.querySelector('[data-part="label"]')!.getBoundingClientRect().left),
    ).toBe(barStart);
  });

  it('keeps the options of the last answer while the next one travels', async () => {
    await open((host) => host.carriers.set(CARRIERS));

    expect(options()).toHaveLength(3);
    expect(rows()).toHaveLength(0);
    expect(document.querySelector('[data-part="busy"][data-ui="spinner"]')).not.toBeNull();
  });
});

const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="combobox"][data-part="positioner"]');
const rows = () => [...layer()!.querySelectorAll<HTMLElement>('[data-part="placeholder"] > *')];
const options = () => [...layer()!.querySelectorAll<HTMLElement>('[role="option"]')];
const status = () => layer()!.querySelector<HTMLElement>('[data-part="status"]')!;
const boxes = (elements: readonly HTMLElement[]) =>
  elements.map((element) => {
    const box = element.getBoundingClientRect();
    return [Math.round(box.top), Math.round(box.height)];
  });

async function open(arrange?: (host: Carriers) => void) {
  const fixture = TestBed.createComponent(Carriers);
  arrange?.(fixture.componentInstance);
  fixture.detectChanges();
  await fixture.whenStable();

  await userEvent.click(document.querySelector<HTMLElement>('[data-part="input"]')!);
  await userEvent.keyboard('{ArrowDown}');
  await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);
  await new Promise((resolve) => setTimeout(resolve, 300));

  return fixture;
}
