import type { GridColumn } from '@slotted/core/grid';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ColumnManager } from './column-manager';

const COLUMNS: GridColumn[] = [
  { id: 'order', label: 'Order', hideable: false },
  { id: 'customer', label: 'Customer' },
  { id: 'notes', label: 'Notes' },
];

/**
 * Below 20rem the footer was a grid of two equal columns, and a label wider
 * than half the panel was cut: `Restore defaults` read `Restore defa…` in the
 * 252-pixel drawer, with no way to read the rest. An action keeps its whole
 * label at every width; actions that do not fit side by side take a row each.
 */
describe('the footer of a narrow column manager', () => {
  it.each(
    ([200, 252, 300, 360] as const).flatMap((width) =>
      (['live', 'confirm'] as const).map((apply) => ({ apply, width })),
    ),
  )('cuts no label at $width px, $apply', ({ apply, width }) => {
    const { container } = render(
      <div style={{ inlineSize: width }}>
        <ColumnManager
          apply={apply}
          columns={COLUMNS}
          defaultColumnState={{ hidden: ['notes'] }}
          presentation="inline"
        />
      </div>,
    );
    const footer = container.querySelector('[data-part="footer"]')!;
    const actions = [...footer.querySelectorAll<HTMLElement>('button')];

    expect(actions.length).toBeGreaterThan(1);
    for (const action of actions) {
      for (const node of [action, ...action.querySelectorAll<HTMLElement>('*')]) {
        expect(node.scrollWidth, action.textContent ?? '').toBeLessThanOrEqual(
          node.clientWidth + 0.5,
        );
      }
    }
    expect(footer.scrollWidth).toBeLessThanOrEqual(footer.clientWidth + 0.5);
  });
});

/**
 * A status ran straight after the column's label (`Order Required`, `Notes
 * Hidden for space`), one space apart, and read as part of the name. A dot in
 * the status's own ink stands between the two, a mark and not a character, so
 * the name a screen reader hears is unchanged.
 */
describe('the status beside a column label', () => {
  it('stands apart from the label behind a dot', () => {
    const { container } = render(<ColumnManager columns={COLUMNS} presentation="inline" />);
    const status = container.querySelector<HTMLElement>('[data-part="status"]')!;
    const dot = getComputedStyle(status, '::before');
    const label = status.closest('label') ?? status.parentElement!;

    expect(status.textContent).toBe('Required');
    expect(label.textContent).toBe('Order Required');
    /* The disc is a border, so forced colors keep it. */
    expect(parseFloat(dot.borderTopWidth) * 2).toBeGreaterThanOrEqual(2);
    expect(dot.borderTopColor).toBe(getComputedStyle(status).color);
    expect(dot.borderTopStyle).toBe('solid');
    expect(parseFloat(dot.marginInlineStart) + parseFloat(dot.marginInlineEnd)).toBeGreaterThan(4);
  });
});
