import { render } from '@testing-library/react';
import { setFilter } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { describe, expect, it } from 'vitest';

import { FilterBar } from './index';
import type { FilterBarField } from './index';

const FIELDS: FilterBarField[] = [{ key: 'a', kind: 'set', label: 'A', options: [] }];
const ONE: FilterGroup = {
  join: 'and',
  rules: [
    {
      field: 'a',
      filter: { kind: 'set', join: 'and', conditions: [{ operator: 'anyOf', value: ['x'] }] },
    },
  ],
};

function bar(value: FilterGroup | null) {
  const { container } = render(
    <div style={{ inlineSize: 390 }}>
      <FilterBar fields={FIELDS} presentation="builder" value={value} />
    </div>,
  );
  const box = (part: string) =>
    container
      .querySelector(`[data-ui="filter-bar"] [data-part="${part}"]`)!
      .getBoundingClientRect();

  return { box };
}

describe('a filter bar on a phone', () => {
  it('stands the filters button at the end of the search line while no chip shows', () => {
    const { box } = bar(null);

    expect(box('summary').top).toBeCloseTo(box('search').top, 0);
    expect(box('frame').height).toBeLessThan(box('search').height * 2);
  });

  it('brings the row of chips back under the search with the first chip', () => {
    const { box } = bar(ONE);

    expect(box('bar').top).toBeGreaterThanOrEqual(box('search').bottom);
  });
});

/**
 * A chip's value truncates, so it clips, and it stood on the control's line
 * of `1`: a 13-pixel box around 13-pixel type, clipping 1.85 pixels below the
 * baseline. The tail of `g` in `Pending` reaches 2.9 pixels below it and was
 * cut. The clip holds the type's whole descent at every size.
 */
describe('the value of a filter chip', () => {
  it.each(['sm', 'md', 'lg'] as const)('keeps its descenders inside its clip at %s', (size) => {
    const { container } = render(
      <div style={{ inlineSize: 800 }}>
        <FilterBar
          defaultValue={{ join: 'and', rules: [{ field: 'status', filter: setFilter(['p']) }] }}
          fields={[
            {
              key: 'status',
              kind: 'set',
              label: 'Status',
              options: [{ label: 'Pending, Shipping', value: 'p' }],
            },
          ]}
          presentation="builder"
          size={size}
        />
      </div>,
    );
    const value = container.querySelector<HTMLElement>('[data-part="chip-value"] [data-value]')!;
    const glyphs = document.createRange();
    glyphs.selectNodeContents(value);

    expect(getComputedStyle(value).overflow).not.toBe('visible');
    expect(glyphs.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      value.getBoundingClientRect().bottom + 0.5,
    );
  });
});
