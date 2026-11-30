import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Avatar } from '../avatar';
import { AvatarGroup } from './index';

/**
 * The summary was a disc as wide as a face, and `+1,236` does not fit a
 * 36-pixel disc: the count broke after its fourth figure and stood on two
 * lines. The summary grows into a pill around its count, on one line, at
 * every size and in every locale's digits.
 */
describe('the overflow summary', () => {
  it.each(
    (['xs', 'sm', 'md', 'lg', 'xl'] as const).flatMap((size) =>
      (['en', 'de-DE', 'hi-IN'] as const).flatMap((locale) =>
        (['circle', 'square'] as const).map((shape) => ({ locale, shape, size })),
      ),
    ),
  )('holds +1,236 on one line: $size $locale $shape', ({ locale, shape, size }) => {
    const { container } = render(
      <AvatarGroup aria-label="Employees" locale={locale} shape={shape} size={size} total={1240}>
        <Avatar name="Maria Chen" />
        <Avatar name="Tomas Reyes" />
        <Avatar name="Priya Raman" />
        <Avatar name="Samuel Okafor" />
      </AvatarGroup>,
    );
    const summary = container.querySelector('[data-part="overflow"] [data-ui="avatar"]')!;
    const face = container.querySelector('[data-part="item"] [data-ui="avatar"]')!;
    const range = document.createRange();
    range.selectNodeContents(summary.querySelector('[data-part="fallback"]')!);
    const lines = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)));
    const text = range.getBoundingClientRect();
    const box = summary.getBoundingClientRect();

    expect(lines.size).toBe(1);
    expect(text.left).toBeGreaterThanOrEqual(box.left);
    expect(text.right).toBeLessThanOrEqual(box.right);
    expect(box.height).toBeCloseTo(face.getBoundingClientRect().height, 1);
    expect(box.width).toBeGreaterThanOrEqual(box.height - 0.01);
  });
});
