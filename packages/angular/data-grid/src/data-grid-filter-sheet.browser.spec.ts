import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { GridCell, GridColumn } from '@slotted/core/grid';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlDataGrid } from './data-grid';

interface Entry {
  id: string;
  payee: string;
}

const ROWS: Entry[] = Array.from({ length: 5 }, (_, index) => ({
  id: `E${String(index)}`,
  payee: `Payee ${String(index)}`,
}));

@Component({
  imports: [SlDataGrid],
  template: `
    <sl-data-grid
      aria-label="Entries"
      rowKey="id"
      [rows]="rows"
      [columns]="columns"
      [current]="current"
    />
  `,
})
class Entries {
  readonly rows = ROWS;
  readonly columns: GridColumn<Entry>[] = [{ id: 'payee', label: 'Payee', rowHeader: true }];
  readonly current: GridCell = { row: 'header', column: 'payee' };
}

beforeEach(async () => {
  await page.viewport(393, 852);
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
});

afterEach(async () => {
  TestBed.resetTestingModule();
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await page.viewport(412, 915);
});

/**
 * A column's filter is a bottom sheet on a phone, as the table's: Clear and
 * Apply are the popover's footer, so the sheet ends in them and draws no Close
 * beside them.
 */
describe('the filter of a column on a phone', () => {
  it('is a sheet that ends in Clear and Apply, with no Close', async () => {
    const fixture = TestBed.createComponent(Entries);
    fixture.detectChanges();
    await fixture.whenStable();

    const header = document.querySelector<HTMLElement>(
      '[role="columnheader"][data-column="payee"]',
    )!;
    header.focus();
    await userEvent.keyboard('{Control>}{Enter}{/Control}');
    await expect.poll(() => menuItem('Filter…')).toBeTruthy();
    await userEvent.click(menuItem('Filter…')!);
    await expect
      .poll(() => document.querySelector('[data-presentation="sheet"] [data-part="filter-panel"]'))
      .toBeTruthy();

    const content = document
      .querySelector('[data-part="filter-panel"]')!
      .closest<HTMLElement>('[data-part="content"]')!;
    const footers = [
      ...content.querySelectorAll<HTMLElement>(':scope > [data-part="footer"]'),
    ].filter((footer) => getComputedStyle(footer).display !== 'none');

    expect(footers).toHaveLength(1);
    expect(footers[0]!.querySelector('[data-part="filter-actions"]')).not.toBeNull();
    for (const button of footers[0]!.querySelectorAll('button')) {
      expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }
  });
});

function menuItem(name: string) {
  return [...document.querySelectorAll<HTMLElement>('[role="menuitem"]')].find(
    (candidate) => candidate.textContent?.trim() === name,
  );
}
