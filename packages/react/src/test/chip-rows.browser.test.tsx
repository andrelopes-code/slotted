import { render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';

import { Cascader } from '../cascader';
import { EntityPicker } from '../entity-picker';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectControl,
  MultiSelectItem,
} from '../multi-select';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select';
import { TagsInput } from '../tags-input';

const VALUES = Array.from({ length: 12 }, (_, index) => `dock-${String(index)}`);
const label = (value: string) => `Dock ${value.slice(5)}`;

interface Place {
  readonly id: string;
  readonly name: string;
  readonly children?: readonly Place[];
}

const PLACES: readonly Place[] = VALUES.map((value) => ({
  id: `region-${value}`,
  name: `Region ${value.slice(5)}`,
  children: [{ id: value, name: label(value) }],
}));

/**
 * A control that shows a multiple selection as one row of chips, and counts
 * what did not fit in a last chip. The chips shrank instead: a tag gives up
 * its width in a flex row (`min-inline-size: 0`, for its own ellipsis), so
 * twelve chosen values drew twelve 20px circles, the row never overflowed,
 * and the collapse that hides what does not fit had nothing to hide.
 */
const CASES: readonly (readonly [string, ReactNode])[] = [
  [
    'select',
    <Select defaultValue={VALUES} multiple>
      <SelectTrigger aria-label="Docks">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {VALUES.map((value) => (
          <SelectItem key={value} value={value}>
            {label(value)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>,
  ],
  [
    'cascader',
    <Cascader
      aria-label="Docks"
      checkedStrategy="child"
      defaultValue={VALUES}
      getChildren={(place: Place) => place.children}
      getKey={(place: Place) => place.id}
      getLabel={(place: Place) => place.name}
      nodes={PLACES}
      selectionMode="multiple"
    />,
  ],
  [
    'multi-select',
    <MultiSelect
      defaultValue={VALUES}
      items={VALUES.map((value) => ({ label: label(value), value }))}
      overflow="collapse"
    >
      <MultiSelectControl aria-label="Docks" />
      <MultiSelectContent>
        {VALUES.map((value) => (
          <MultiSelectItem key={value} value={value}>
            {label(value)}
          </MultiSelectItem>
        ))}
      </MultiSelectContent>
    </MultiSelect>,
  ],
  [
    'entity picker',
    <EntityPicker
      aria-label="Docks"
      defaultValue={VALUES}
      items={VALUES.map((value) => ({ id: value, label: label(value) }))}
      selectionMode="multiple"
    />,
  ],
  [
    'tags input',
    <TagsInput aria-label="Docks" defaultValue={VALUES.map(label)} overflow="collapse" />,
  ],
];

/** The chip that counts what did not fit: `data-overflow` in a popup's trigger, `data-count` in a field. */
const COUNT = '[data-ui-tag]:is([data-overflow], [data-count])';

describe.each(CASES)('twelve values chosen in a %s', (_, node) => {
  it('draws each shown chip whole and counts the rest', async () => {
    const { container } = render(<div style={{ inlineSize: 360 }}>{node}</div>);

    /* The collapse measures after layout. */
    await expect.poll(() => container.querySelector(`${COUNT}:not([hidden])`)).not.toBeNull();

    const shown = [
      ...container.querySelectorAll<HTMLElement>(
        '[data-ui-tag]:not([data-overflow], [data-count], [hidden])',
      ),
    ];
    for (const chip of shown) {
      const words = chip.querySelector<HTMLElement>('[data-part-label]')!;
      expect(words.scrollWidth, chip.textContent ?? '').toBeLessThanOrEqual(words.clientWidth);
    }

    const count = container.querySelector(COUNT)!.textContent ?? '';
    expect(count.trim()).toMatch(new RegExp(`\\+${String(VALUES.length - shown.length)}\\b`));
  });
});

describe('one long value chosen in a select', () => {
  /* The chip that keeps its width is still bounded by the lane. */
  it('draws the chip inside the lane, cut by its ellipsis', () => {
    const value = 'Northern distribution center, dock forty-two, cold store annex';
    const { container } = render(
      <div style={{ inlineSize: 240 }}>
        <Select defaultValue={[value]} multiple>
          <SelectTrigger aria-label="Docks">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={value}>{value}</SelectItem>
          </SelectContent>
        </Select>
      </div>,
    );
    const row = container.querySelector('[data-part-tags]')!.getBoundingClientRect();
    const chip = container.querySelector('[data-ui-tag]:not([data-overflow])')!;

    expect(chip.getBoundingClientRect().right).toBeLessThanOrEqual(row.right + 0.5);
    expect(container.querySelector('[data-ui-tag][data-overflow]:not([hidden])')).toBeNull();
  });
});

describe('a long first value among others, in a select and a cascader', () => {
  /* The first chip took the whole lane, so the collapse hid it with the rest
     and the control showed "+3" alone. */
  const long = 'Northern distribution center, dock forty-two, cold store annex';
  const values = [long, 'dock-1', 'dock-2'];

  it.each([
    [
      'select',
      <Select defaultValue={values} multiple>
        <SelectTrigger aria-label="Docks">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {values.map((value) => (
            <SelectItem key={value} value={value}>
              {value}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>,
    ],
    [
      'cascader',
      <Cascader
        aria-label="Docks"
        checkedStrategy="child"
        defaultValue={values}
        getChildren={(place: Place) => place.children}
        getKey={(place: Place) => place.id}
        getLabel={(place: Place) => place.name}
        nodes={values.map((value) => ({
          id: `region-${value}`,
          name: 'Region',
          children: [{ id: value, name: value }],
        }))}
        selectionMode="multiple"
      />,
    ],
  ])('keeps the first chip, cut, beside the count in a %s', async (_, node) => {
    const { container } = render(<div style={{ inlineSize: 240 }}>{node}</div>);
    await expect.poll(() => container.querySelector(`${COUNT}:not([hidden])`)).not.toBeNull();

    const first = container.querySelector<HTMLElement>('[data-part-tags] > [data-ui-tag]')!;
    expect(first.hasAttribute('hidden')).toBe(false);

    const row = container.querySelector('[data-part-tags]')!.getBoundingClientRect();
    const count = container.querySelector(`${COUNT}:not([hidden])`)!.getBoundingClientRect();
    expect(count.right).toBeLessThanOrEqual(row.right + 0.5);

    const words = first.querySelector<HTMLElement>('[data-part-label]')!;
    expect(words.clientWidth).toBeGreaterThan(0);
  });
});

describe('an entity picker with people chosen', () => {
  /* The avatar in a chip stood inside the tag's text inset: at `lg` a chip
     was 35.7px in a 28px row and the control 41.2px instead of 38px. */
  it.each(['sm', 'md', 'lg'] as const)('stays one control tall at %s', (size) => {
    const { container } = render(
      <div style={{ inlineSize: 480 }}>
        <EntityPicker
          aria-label="People"
          defaultValue={['ana', 'bruno']}
          items={[
            { id: 'ana', label: 'Ana Silva' },
            { id: 'bruno', label: 'Bruno Costa' },
          ]}
          selectionMode="multiple"
          size={size}
        />
      </div>,
    );
    const control = container.querySelector<HTMLElement>(
      '[data-ui-entity-picker] > [data-part-control]',
    )!;
    const height = parseFloat(getComputedStyle(control).getPropertyValue('--_height'));

    expect(control.getBoundingClientRect().height).toBeCloseTo(height, 1);
  });
});
