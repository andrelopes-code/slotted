import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { SlFilterBar } from './filter-bar';
import type { FilterBarField } from './filter-bar.constants';

@Component({
  imports: [SlFilterBar],
  template: `<div slFilterBar presentation="builder" [fields]="fields" [defaultOpen]="true"></div>`,
})
class Bar {
  readonly fields: FilterBarField[] = [{ key: 'name', kind: 'text', label: 'Name' }];
}

afterEach(async () => {
  await page.viewport(412, 915);
});

/** The twin of `filter-bar-rule-card.browser.test.tsx` in `@slotted/react`. */
describe('a rule card in the narrow builder', () => {
  it('spans its summary across the card, under the remove control', async () => {
    await page.viewport(393, 852);
    TestBed.createComponent(Bar).detectChanges();
    await expect.poll(() => document.querySelector('[data-part="add-rule"]')).toBeTruthy();

    await userEvent.click(document.querySelector('[data-part="add-rule"]')!);

    await expect.poll(() => document.querySelector('[data-part="rule-summary"]')).toBeTruthy();
    const rule = document.querySelector<HTMLElement>('[data-part="rule"]')!;
    const summary = document.querySelector<HTMLElement>('[data-part="rule-summary"]')!;
    const chevron = summary.querySelector('[data-ui-icon]')!.getBoundingClientRect();
    const remove = rule.querySelector<HTMLElement>(':scope > [data-part="remove"]')!;
    const box = rule.getBoundingClientRect();
    const inner = {
      left: box.left + rule.clientLeft,
      right: box.left + rule.clientLeft + rule.clientWidth,
    };
    const column = Number.parseFloat(getComputedStyle(rule).gridTemplateColumns.split(' ')[1]!);
    const target = remove.getBoundingClientRect();
    const hit = document.elementFromPoint(
      target.left + target.width / 2,
      target.top + target.height / 2,
    );

    expect(summary.getBoundingClientRect().left).toBeCloseTo(inner.left, 1);
    expect(summary.getBoundingClientRect().right).toBeCloseTo(inner.right, 1);
    expect(chevron.right).toBeCloseTo(inner.right - column, 1);
    expect(hit?.closest('[data-part="remove"]')).toBe(remove);
  });
});
