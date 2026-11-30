import { render, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Checkbox } from '../checkbox';
import { CheckboxGroup } from '../checkbox-group';
import {
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverHeader,
  PopoverLayer,
  PopoverTitle,
  PopoverTrigger,
} from '../popover';
import { Tour } from '../tour';
import { atPixelRatio, paint } from './ink';

afterEach(() => document.body.replaceChildren());

const CHOICES = (
  <CheckboxGroup aria-label="Status" defaultValue={['pending']}>
    <Checkbox value="pending">Pending</Checkbox>
    <Checkbox value="shipped">Shipped</Checkbox>
    <Checkbox value="returned">Returned</Checkbox>
  </CheckboxGroup>
);

/**
 * A body is the part of an overlay that scrolls, so it clips whatever its
 * content draws past its own box. The space between the header and the body
 * was the header's padding, or a margin, and the body started at its first
 * control's edge: the hover ground a checkbox draws 6.25 pixels past its row
 * was cut flat at the top under "Show orders that are". The space is the
 * body's padding now, inside what it clips.
 */
describe.each<[string, ReactNode]>([
  [
    'popover',
    <Popover defaultOpen>
      <PopoverTrigger>Status</PopoverTrigger>
      <PopoverLayer>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Show orders that are</PopoverTitle>
          </PopoverHeader>
          <PopoverBody>{CHOICES}</PopoverBody>
        </PopoverContent>
      </PopoverLayer>
    </Popover>,
  ],
  [
    'tour',
    <Tour
      defaultOpen
      steps={[{ id: 'status', title: 'Show orders that are', content: CHOICES }]}
    />,
  ],
])('the body of a %s', (_, node) => {
  it('holds the hover ground of its first and last control inside what it clips', async () => {
    render(node);
    await waitFor(() => expect(document.querySelectorAll('[data-ui="checkbox"]')).toHaveLength(3));
    const controls = [...document.querySelectorAll<HTMLElement>('[data-ui="checkbox"]')];
    const body = controls[0]!.closest<HTMLElement>('[data-part="body"]')!;
    const clip = body.getBoundingClientRect();

    const grounds = [controls[0]!, controls.at(-1)!].map(ground);

    for (const box of grounds) {
      expect(box.top).toBeGreaterThanOrEqual(clip.top - 0.5);
      expect(box.bottom).toBeLessThanOrEqual(clip.bottom + 0.5);
    }
  });

  /* The cover that hides the edge shadow was solid for 30% of its height and
     the shadow ran past it: once the body began under the title rather than
     at its first control, a grey line stood under the title of a body that
     did not scroll. */
  it('draws no edge shadow while it does not scroll', async () => {
    /* On a fractional pixel, as the panel stood on the documentation page. */
    render(<div style={{ paddingBlockStart: 0.3 }}>{node}</div>);
    await waitFor(() => expect(document.querySelectorAll('[data-ui="checkbox"]')).toHaveLength(3));
    const body = document
      .querySelector<HTMLElement>('[data-ui="checkbox"]')!
      .closest<HTMLElement>('[data-part="body"]')!;
    await Promise.all(document.getAnimations().map((animation) => animation.finished));

    const strongest = await atPixelRatio(2, async () => shadeAtEdges(body, await paint()));

    expect(strongest).toBeLessThan(2);
  });
});

/** The strongest difference from the body's ground along its two padding bands. */
function shadeAtEdges(body: HTMLElement, painted: Awaited<ReturnType<typeof paint>>): number {
  const { data, origin, scale, width } = painted;
  const box = body.getBoundingClientRect();
  const style = getComputedStyle(body);
  const inset = parseFloat(style.paddingInlineStart);
  const device = (value: number, offset: number) => (value + offset) * scale;
  const luminance = (column: number, row: number) => {
    const at = (row * width + column) * 4;
    return 0.2126 * data[at]! + 0.7152 * data[at + 1]! + 0.0722 * data[at + 2]!;
  };
  const ground = luminance(
    Math.round(device(box.left + 2, origin.x)),
    Math.round(device(box.top + box.height / 2, origin.y)),
  );
  /* The bands stop 2 pixels short of the first and the last control. The
     top one starts a pixel above the body, over the surface the header
     shares, because the panel is drawn on whole device pixels: the hairline
     was the body's first row. The bottom one stops a pixel short of the
     panel's border, for the same reason. */
  const controls = body.querySelectorAll('[data-ui="checkbox"]');
  const first = controls[0]!.getBoundingClientRect();
  const last = controls[controls.length - 1]!.getBoundingClientRect();
  const bands = [
    [box.top - 1, first.top - 2],
    [last.bottom + 2, box.bottom - 1],
  ];

  /* Every device row the band covers whole: the shadow showed in the body's
     first row alone. */
  let strongest = 0;
  for (const [from, to] of bands) {
    const top = Math.ceil(device(from!, origin.y));
    const bottom = Math.floor(device(to!, origin.y)) - 1;
    for (let row = top; row <= bottom; row += 1) {
      const start = Math.ceil(device(box.left + inset, origin.x));
      const end = Math.floor(device(box.right - inset, origin.x));
      for (let column = start; column < end; column += 2) {
        strongest = Math.max(strongest, Math.abs(luminance(column, row) - ground));
      }
    }
  }

  return strongest;
}

/** The box the checkbox paints its hover ground in: its label's `::before`. */
function ground(control: HTMLElement): { top: number; bottom: number } {
  const label = control.querySelector<HTMLElement>('[data-part="label"]')!;
  const box = label.getBoundingClientRect();
  const before = getComputedStyle(label, '::before');

  return {
    top: box.top + Math.min(0, parseFloat(before.top)),
    bottom: box.bottom - Math.min(0, parseFloat(before.bottom)),
  };
}
