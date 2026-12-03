import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ColorPicker } from './index';

describe('the row of a color picker', () => {
  /* The swatch stood at the control height of `md` (34px), the text at `sm`
     (30px) whatever the picker's size, and the notation at the inner size
     (24px): three heights on one line. */
  it.each(['sm', 'md', 'lg'] as const)('stands at one height at %s', (size) => {
    const { container } = render(<ColorPicker defaultValue="#2563EB" size={size} />);
    const heights = [
      '[data-part-swatch]',
      '[data-part-row] > [data-ui-text-field]',
      '[data-part-format]',
      '[data-part-eyedropper]',
    ].flatMap((selector) => {
      const part = container.querySelector(selector);

      return part ? [Math.round(part.getBoundingClientRect().height)] : [];
    });

    expect(new Set(heights).size, heights.join(', ')).toBe(1);
  });

  /* Beside the notation and the eyedropper the 256px panel left the text 87px
     for a value of 157px: an oklch value with alpha showed one character. */
  it.each(['rgb(22 163 74 / 60%)', 'oklch(62.7% 0.17 149.2 / 60%)'])(
    'gives the text %s a line of its own, whole',
    (value) => {
      const { container } = render(<ColorPicker defaultValue={value} />);
      const row = container.querySelector<HTMLElement>('[data-part-row]')!;
      const input = row.querySelector<HTMLInputElement>('[data-part-input]')!;
      const swatch = row.querySelector('[data-part-swatch]')!.getBoundingClientRect();
      const eyedropper = row.querySelector('[data-part-eyedropper]');
      const end = (eyedropper ?? row.querySelector('[data-part-format]')!).getBoundingClientRect();

      expect(input.scrollWidth).toBeLessThanOrEqual(input.clientWidth);
      expect(Math.round(input.getBoundingClientRect().top)).toBeGreaterThan(
        Math.round(swatch.bottom),
      );
      expect(Math.round(end.top)).toBe(Math.round(swatch.top));
      expect(Math.round(end.right)).toBe(Math.round(row.getBoundingClientRect().right));
    },
  );
});

describe('a color outside sRGB', () => {
  /* A warning is said in words in the tone's ink, never by an icon. */
  it('says so in words alone, on one line', () => {
    const { container } = render(<ColorPicker defaultValue="oklch(0.9 0.3 150)" />);
    const gamut = container.querySelector('[data-part-gamut]')!;

    expect(gamut.querySelector('[data-ui-icon], svg')).toBeNull();

    const range = document.createRange();
    range.selectNodeContents(gamut);
    const lines = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)));
    expect(lines.size).toBe(1);
  });
});
