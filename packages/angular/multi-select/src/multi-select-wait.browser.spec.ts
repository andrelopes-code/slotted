import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { SlMultiSelect } from './multi-select';
import { SlMultiSelectItem } from './multi-select-items';

const CUSTOMERS = ['Alfreds Futterkiste', 'Berglunds snabbköp', 'Blauer See Delikatessen'];

@Component({
  imports: [SlField, SlFieldLabel, SlMultiSelect, SlMultiSelectItem],
  template: `
    <div slField>
      <label slFieldLabel>Customers</label>
      <sl-multi-select
        [loading]="loading()"
        [presentation]="presentation()"
        [messages]="{ loading: 'Searching customers…' }"
      >
        @for (name of customers(); track name) {
          <sl-multi-select-item [value]="name" [label]="name" />
        }
      </sl-multi-select>
    </div>
  `,
})
class Customers {
  readonly customers = signal<readonly string[]>([]);
  readonly loading = signal(true);
  readonly presentation = signal<'auto' | 'popover'>('popover');
}

afterEach(async () => {
  TestBed.resetTestingModule();
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await page.viewport(412, 915);
});

/** The twin of `multi-select-wait.browser.test.tsx` in `@slotted/react`. */
describe('a multi-select waiting for its options', () => {
  it.each([
    ['anchored', 'popover', 1024],
    ['in a sheet', 'auto', 393],
  ] as const)(
    'draws the first answer as rows where the options will stand, %s',
    async (_, presentation, width) => {
      const fixture = await open(width, (host) => host.presentation.set(presentation));
      const waiting = boxes(rows());
      const barStart = Math.round(
        rows()[0]!.querySelector('[data-ui="skeleton"]')!.getBoundingClientRect().left,
      );

      expect(rows()).toHaveLength(3);
      expect(layer()!.querySelector('[data-part="empty"]')).toBeNull();
      expect(status().textContent?.trim()).toBe('Searching customers…');
      expect(status().getBoundingClientRect().height).toBeLessThanOrEqual(1);

      fixture.componentInstance.customers.set(CUSTOMERS);
      fixture.componentInstance.loading.set(false);
      fixture.detectChanges();
      await expect.poll(() => options().length).toBe(3);
      await new Promise((resolve) => setTimeout(resolve, 300));

      expect(boxes(options())).toEqual(waiting);
      expect(
        Math.round(
          options()[0]!.querySelector('[data-part="label"]')!.getBoundingClientRect().left,
        ),
      ).toBe(barStart);
    },
  );

  it('keeps the options of the last answer while the next one travels', async () => {
    await open(393, (host) => {
      host.customers.set(CUSTOMERS);
      host.presentation.set('auto');
    });

    expect(options()).toHaveLength(3);
    expect(rows()).toHaveLength(0);
    expect(layer()!.querySelector('[data-part="search-icon"] [data-ui="spinner"]')).not.toBeNull();
  });
});

const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="multi-select"][data-part="positioner"]');
const rows = () => [...layer()!.querySelectorAll<HTMLElement>('[data-part="placeholder"] > *')];
const options = () => [...layer()!.querySelectorAll<HTMLElement>('[role="option"]')];
const status = () => layer()!.querySelector<HTMLElement>('[data-part="status"]')!;
const boxes = (elements: readonly HTMLElement[]) =>
  elements.map((element) => {
    const box = element.getBoundingClientRect();
    return [Math.round(box.top), Math.round(box.height)];
  });

/** A press on the control: a mouse on a desktop, a finger on a phone, as each opens it. */
async function open(width: number, arrange: (host: Customers) => void) {
  await page.viewport(width, 852);
  const phone = width < 480;
  if (phone) {
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  }
  const fixture = TestBed.createComponent(Customers);
  arrange(fixture.componentInstance);
  fixture.detectChanges();
  await fixture.whenStable();
  const control = document.querySelector<HTMLElement>('[data-part="input"]')!;

  if (phone) await touch(control);
  else await userEvent.click(control);

  await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);
  await new Promise((resolve) => setTimeout(resolve, 300));

  return fixture;
}

async function touch(element: Element) {
  const rect = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  const x = (frame?.left ?? 0) + (rect.left + Math.min(20, rect.width / 2)) * scale;
  const y = (frame?.top ?? 0) + (rect.top + rect.height / 2) * scale;
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
