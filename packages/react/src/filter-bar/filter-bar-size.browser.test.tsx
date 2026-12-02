import { render } from '@testing-library/react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { installControlHeights } from '../test/control-heights';
import { FilterBar } from './index';
import type { FilterBarField } from './index';

const FIELDS: FilterBarField[] = [{ key: 'name', kind: 'text', label: 'Name' }];

const height = (element: Element | null) => element!.getBoundingClientRect().height;
const button = (name: string) =>
  [...document.querySelectorAll('button')].find((candidate) => candidate.textContent === name)!;

let removeHeights = () => {};

beforeEach(() => {
  removeHeights = installControlHeights();
});

afterEach(async () => {
  removeHeights();
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true });
  await page.viewport(412, 915);
});

/*
 * The builder drew its own controls at a literal `sm`, whatever the bar's
 * size: on a touch screen the sheet's buttons and match control stood at the
 * fine 30 px beside the 44 px controls of the bar that opened it, and its
 * primary action was the smallest button on screen.
 */
describe('the controls of the filter builder', () => {
  it('take the bar size in the sheet on a touch screen', async () => {
    await page.viewport(393, 852);
    render(<FilterBar defaultOpen fields={FIELDS} presentation="builder" />);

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
      render(
        <FilterBar
          defaultValue={{
            join: 'and',
            rules: [
              {
                field: 'name',
                filter: {
                  kind: 'text',
                  join: 'and',
                  conditions: [{ operator: 'contains', value: 'Acme' }],
                },
              },
            ],
          }}
          fields={FIELDS}
          size={size}
        />,
      );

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
