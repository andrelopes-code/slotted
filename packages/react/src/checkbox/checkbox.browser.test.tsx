import { render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { describe, expect, it } from 'vitest';

import { TextField } from '../text-field';
import { VisuallyHidden } from '../visually-hidden';
import { Checkbox } from './checkbox';

/**
 * On a row of fields and buttons the plain halo is shorter than the controls
 * beside it and stands outside the root's box, over the row's gap. The
 * `control` variant is one control tall and holds the halo inside its box.
 */
describe('a checkbox on a row of controls', () => {
  it.each(DENSITIES)(
    'holds a halo one control tall inside its root at a label gap of $gap',
    ({ gap, height }) => {
      const { root, label, field } = row('control', gap, height);
      const halo = haloBox(label);
      const box = root.getBoundingClientRect();

      expect(halo.bottom - halo.top).toBeCloseTo(field.getBoundingClientRect().height, 1);
      expect(halo.top).toBeCloseTo(box.top, 1);
      expect(halo.bottom).toBeCloseTo(box.bottom, 1);
      expect(halo.left).toBeCloseTo(box.left, 1);
      expect(halo.right).toBeCloseTo(box.right, 1);
      expect(getComputedStyle(root).columnGap).toBe(gap);
    },
  );

  it('keeps the plain halo outside the root, where a stack of choices wants it', () => {
    const { root, label } = row('plain', '8px', '28px');
    const halo = haloBox(label);
    const box = root.getBoundingClientRect();

    expect(halo.left).toBeLessThan(box.left);
    expect(halo.right).toBeGreaterThan(box.right);
  });
});

describe('a label that does not wrap', () => {
  it('shrinks to its column, so a child that cuts with an ellipsis cuts', () => {
    const { container } = render(
      <div style={{ inlineSize: 200 }}>
        <Checkbox description="18/11/2026">
          <span
            style={{
              display: 'block',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            A description far longer than the two hundred pixels of its container
          </span>
        </Checkbox>
      </div>,
    );
    const root = container.querySelector<HTMLElement>('[data-ui="checkbox"][data-part="root"]')!;
    const label = root.querySelector<HTMLElement>('[data-part="label"]')!;
    const text = label.querySelector('span')!;

    expect(label.getBoundingClientRect().right).toBeLessThanOrEqual(
      root.getBoundingClientRect().right + 0.5,
    );
    expect(text.scrollWidth).toBeGreaterThan(text.clientWidth);
  });
});

const DENSITIES = [
  { gap: '12px', height: '34px' },
  { gap: '8px', height: '28px' },
  { gap: '6px', height: '26px' },
];

function row(variant: 'control' | 'plain', gap: string, height: string) {
  const { container } = render(
    <div
      style={
        {
          '--slotted-control-height-md': height,
          '--slotted-control-label-gap-md': gap,
          alignItems: 'center',
          columnGap: 6,
          display: 'grid',
          gridTemplateColumns: '10rem auto',
          justifyItems: 'start',
        } as CSSProperties
      }
    >
      <TextField aria-label="Name" />
      <Checkbox variant={variant}>Active</Checkbox>
    </div>,
  );

  return {
    field: container.querySelector<HTMLElement>('[data-ui="text-field"]')!,
    label: container.querySelector<HTMLElement>('[data-ui="checkbox"] [data-part="label"]')!,
    root: container.querySelector<HTMLElement>('[data-ui="checkbox"][data-part="root"]')!,
  };
}

/** The box of the label's `::after`, from its used insets against the label. */
/**
 * A box named by hidden text, as in a table row or a data list, has no label
 * for the wash to reach, and the wash still stood half the label gap off the
 * box: 28 pixels square at `md`, six pixels off a 16-pixel box, and three
 * pixels from the edge of a data-list row. It is the target now, the 24-pixel
 * square the pointer hits, centered on the box at every size and gap.
 */
describe('a checkbox named by hidden text', () => {
  it.each(
    (['sm', 'md', 'lg'] as const).flatMap((size) =>
      (['8px', '12px', '16px'] as const).map((gap) => ({ gap, size })),
    ),
  )('washes the 24-pixel target around the box: $size, gap $gap', ({ gap, size }) => {
    const { container } = render(
      <div
        style={
          {
            '--slotted-control-label-gap-sm': gap,
            '--slotted-control-label-gap-md': gap,
            '--slotted-control-label-gap-lg': gap,
          } as CSSProperties
        }
      >
        <Checkbox size={size}>
          <VisuallyHidden>Select Acme Logistics</VisuallyHidden>
        </Checkbox>
      </div>,
    );
    const root = container.querySelector('[data-ui="checkbox"]')!;
    const box = root.querySelector('input')!.getBoundingClientRect();
    const halo = haloBox(root.querySelector('label')!);

    expect(root.hasAttribute('data-label-hidden')).toBe(true);
    expect(halo.bottom - halo.top).toBeCloseTo(24, 0);
    expect(halo.right - halo.left).toBeCloseTo(24, 0);
    expect((halo.top + halo.bottom) / 2).toBeCloseTo(box.top + box.height / 2, 0);
    expect((halo.left + halo.right) / 2).toBeCloseTo(box.left + box.width / 2, 0);
  });
});

function haloBox(label: HTMLElement) {
  const box = label.getBoundingClientRect();
  const style = getComputedStyle(label, '::after');

  return {
    bottom: box.bottom - parseFloat(style.bottom),
    left: box.left + parseFloat(style.left),
    right: box.right - parseFloat(style.right),
    top: box.top + parseFloat(style.top),
  };
}
