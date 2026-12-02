import { render } from '@testing-library/react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { FilterBar } from './index';
import type { FilterBarField } from './index';

const FIELDS: FilterBarField[] = [{ key: 'name', kind: 'text', label: 'Name' }];

afterEach(async () => {
  await page.viewport(412, 915);
});

/*
 * In the narrow builder a rule's summary sat in the first column of
 * `"summary remove"`, so its hover and pressed fill stopped at the chevron
 * and left the remove column bare: on a 393 px screen the rule spans
 * x = 18 to 373 and the pressed fill x = 19 to 332.
 */
describe('a rule card in the narrow builder', () => {
  it('spans its summary across the card, under the remove control', async () => {
    await page.viewport(393, 852);
    render(<FilterBar defaultOpen fields={FIELDS} presentation="builder" />);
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
