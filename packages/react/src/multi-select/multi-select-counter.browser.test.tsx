import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { MultiSelect, MultiSelectContent, MultiSelectControl, MultiSelectItem } from './index';

const CATEGORIES = [
  { value: 'beverages', label: 'Beverages' },
  { value: 'condiments', label: 'Condiments' },
  { value: 'confections', label: 'Confections' },
  { value: 'dairy', label: 'Dairy products' },
];

function Limited({ width }: { width: number }) {
  return (
    <div style={{ inlineSize: width }}>
      <MultiSelect max={3} defaultValue={['beverages', 'confections']} items={CATEGORIES}>
        <MultiSelectControl aria-label="Featured categories" placeholder="Add a category" />
        <MultiSelectContent>
          {CATEGORIES.map((category) => (
            <MultiSelectItem key={category.value} value={category.value}>
              {category.label}
            </MultiSelectItem>
          ))}
        </MultiSelectContent>
      </MultiSelect>
    </div>
  );
}

/* The counter shrank with the row of chips: both gave way in proportion to
   their width, and in a 336-pixel frame "2 of 3" was drawn in 20.4 of its
   32 pixels, as "2 o…". The chips wrap to a second line instead; only a frame
   too narrow for a chip shortens the count. */
describe('the counter of a multi-select with a limit', () => {
  it('keeps its whole text while the chips can wrap', async () => {
    const { container } = render(<Limited width={336} />);
    const counter = container.querySelector<HTMLElement>('[data-part-counter]')!;

    await expect.poll(() => counter.textContent).toContain('2');

    expect(counter.scrollWidth).toBeLessThanOrEqual(counter.clientWidth);
  });

  it('gives way before the buttons in a frame too narrow for a chip', () => {
    const { container } = render(<Limited width={112} />);
    const root = container.querySelector('[data-ui-multi-select]')!.getBoundingClientRect();
    const trigger = container.querySelector('[data-part-trigger]')!.getBoundingClientRect();

    expect(trigger.right).toBeLessThanOrEqual(root.right);
  });
});
