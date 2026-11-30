import { render } from '@testing-library/react';
import type { CSSProperties, ReactNode } from 'react';
import { describe, expect, it } from 'vitest';

import { EntityPicker, localEntitySource } from '../entity-picker';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectControl,
  MultiSelectItem,
} from '../multi-select';
import { TagsInput } from '../tags-input';
import { Textarea } from '../textarea';

const VALUES = Array.from({ length: 8 }, (_, index) => `warehouse-${String(index + 1)}`);
const ITEMS = VALUES.map((value) => ({ value, label: `Warehouse ${value.slice(10)}` }));
const PEOPLE = VALUES.map((value) => ({ id: value, label: `Reviewer ${value.slice(10)}` }));

/** A theme that draws every control as a pill. */
const PILL = { '--slotted-control-radius': '9999px', inlineSize: 240 } as CSSProperties;

/**
 * A control whose frame grows in the block axis: lines of text, rows of chips.
 * With the control radius at 9999 pixels (a pill theme) the frame took the
 * radius of half its whole height: a 220-pixel textarea became a stadium and
 * three rows of chips ran past the curve of their own border. The corner is
 * capped at half the control's one-line height, which is the pill a one-line
 * control draws, so a one-line control looks the same and a taller one keeps
 * that corner.
 */
const CASES: readonly (readonly [string, string, ReactNode])[] = [
  ['textarea', '[data-ui-textarea]', <Textarea aria-label="Notes" rows={8} />],
  [
    'tags-input',
    '[data-ui-tags-input]',
    <TagsInput aria-label="Docks" defaultValue={VALUES} overflow="wrap" />,
  ],
  [
    'multi-select',
    '[data-ui-multi-select][data-part-root]',
    <MultiSelect defaultValue={VALUES} items={ITEMS} overflow="wrap">
      <MultiSelectControl aria-label="Warehouses" />
      <MultiSelectContent>
        {ITEMS.map((item) => (
          <MultiSelectItem key={item.value} value={item.value}>
            {item.label}
          </MultiSelectItem>
        ))}
      </MultiSelectContent>
    </MultiSelect>,
  ],
  [
    'entity-picker',
    '[data-ui-entity-picker] > [data-part-control]',
    <EntityPicker
      aria-label="Reviewers"
      defaultValue={VALUES}
      entities={PEOPLE}
      overflow="wrap"
      selectionMode="multiple"
      source={localEntitySource(PEOPLE)}
    />,
  ],
];

describe.each(CASES)('the frame of a %s taller than one line', (_, frame, node) => {
  it('keeps the corner of its one-line pill', () => {
    const { container } = render(<div style={PILL}>{node}</div>);
    const element = container.querySelector<HTMLElement>(frame)!;
    const style = getComputedStyle(element);
    /* The family's one-line height, the step its size reads. */
    const oneLine = parseFloat(style.getPropertyValue('--_height'));

    expect(element.getBoundingClientRect().height).toBeGreaterThan(oneLine * 1.5);
    expect(parseFloat(style.borderTopLeftRadius)).toBeCloseTo(oneLine / 2, 1);
  });
});
