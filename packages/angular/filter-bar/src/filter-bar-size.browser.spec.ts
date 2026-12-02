import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { FilterGroup } from '@slotted/core/filter';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlFilterBar } from './filter-bar';
import type { FilterBarField, FilterBarSize } from './filter-bar.constants';

const FIELDS: FilterBarField[] = [{ key: 'name', kind: 'text', label: 'Name' }];
const ACME: FilterGroup = {
  join: 'and',
  rules: [
    {
      field: 'name',
      filter: { kind: 'text', join: 'and', conditions: [{ operator: 'contains', value: 'Acme' }] },
    },
  ],
};
const STEPS = { sm: '30px', md: '34px', lg: '38px' } as const;

@Component({
  imports: [SlFilterBar],
  template: `<div
    slFilterBar
    presentation="builder"
    [fields]="fields"
    [defaultOpen]="opened()"
    [defaultValue]="value()"
    [size]="size()"
  ></div>`,
})
class Bar {
  readonly fields = FIELDS;
  readonly opened = input(false);
  readonly value = input<FilterGroup | null>(null);
  readonly size = input<FilterBarSize>('md');
}

/** The control heights of the default theme at its comfortable density, raised under a coarse pointer. */
function installControlHeights() {
  const sizes = Object.entries(STEPS);
  const style = document.createElement('style');
  style.textContent = [
    ':root {',
    '  --slotted-target-comfortable: 44px;',
    ...sizes.map(([size, step]) => `  --slotted-control-height-${size}: ${step};`),
    ...sizes.map(([size, step]) => `  --slotted-control-fine-height-${size}: ${step};`),
    '}',
    '@media (pointer: coarse) {',
    '  :root {',
    ...sizes.map(
      ([size, step]) =>
        `    --slotted-control-height-${size}: max(${step}, var(--slotted-target-comfortable));`,
    ),
    '  }',
    '}',
  ].join('\n');
  document.head.append(style);
  return () => style.remove();
}

function mount(inputs: { opened?: boolean; value?: FilterGroup; size?: FilterBarSize }) {
  const fixture = TestBed.createComponent(Bar);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges();
  return fixture;
}

const height = (element: Element | null) => element!.getBoundingClientRect().height;
const button = (name: string) =>
  [...document.querySelectorAll('button')].find(
    (candidate) => candidate.textContent?.trim() === name,
  )!;

let removeHeights = () => {};

beforeEach(async () => {
  removeHeights = installControlHeights();
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true });
});

afterEach(async () => {
  removeHeights();
  await page.viewport(412, 915);
});

/** The twin of `filter-bar-size.browser.test.tsx` in `@slotted/react`. */
describe('the controls of the filter builder', () => {
  it('take the bar size in the sheet on a touch screen', async () => {
    await page.viewport(393, 852);
    mount({ opened: true });

    await expect.poll(() => document.querySelector('[data-part="add-rule"]')).toBeTruthy();
    const bar = height(document.querySelector('[data-part="summary"]'));

    expect(matchMedia('(pointer: coarse)').matches).toBe(true);
    expect({
      addRule: height(document.querySelector('[data-part="add-rule"]')),
      apply: height(button('Apply')),
      cancel: height(button('Cancel')),
      match: height(document.querySelector('[data-part="join"] [data-ui-segmented-control]')),
    }).toEqual({ addRule: bar, apply: bar, cancel: bar, match: bar });
  });

  it.each(['sm', 'md', 'lg'] as const)(
    'take the bar size in the rule popover on a desktop (%s)',
    async (size) => {
      await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
      await page.viewport(1280, 800);
      mount({ value: ACME, size });

      await userEvent.click(document.querySelector('[data-part="chip-value"]')!);
      await expect.poll(() => document.querySelector('[data-part="rule"]')).toBeTruthy();
      const operand = height(document.querySelector('[data-part="rule"] [data-ui="text-field"]'));

      expect(matchMedia('(pointer: coarse)').matches).toBe(false);
      expect({ clear: height(button('Clear')), done: height(button('Done')) }).toEqual({
        clear: operand,
        done: operand,
      });
    },
  );
});
