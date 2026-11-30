import { render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { describe, expect, it } from 'vitest';

import { Rating } from './rating';

const SOLID = 'rgb(200, 30, 40)';
const BORDER = 'rgb(120, 10, 20)';
const LIT = 'rgb(250, 200, 0)';

const TONES = {
  '--slotted-duration-instant': '0s',
  '--slotted-control-transition-duration': '0s',
  '--slotted-rating-lit-color': LIT,
  '--slotted-tone-danger-solid': SOLID,
  '--slotted-tone-danger-border': BORDER,
} as CSSProperties;

/* An invalid rating lit its chosen stars in the warning yellow beside empty
   stars edged in danger red: one control in two tones. The lit stars take the
   danger solid, as a checked invalid checkbox and an invalid slider's
   indicator do, and keep the edge the empty stars carry. */
describe('an invalid rating with a value', () => {
  it('lights its chosen stars in the danger solid, edged like the empty ones', () => {
    const { container } = render(
      <div style={TONES}>
        <Rating aria-label="Supplier rating" defaultValue={2} invalid />
      </div>,
    );

    const lit = container.querySelector('[data-part-fill] svg')!;
    const empty = container.querySelector('[data-part-symbol] svg')!;

    expect(getComputedStyle(lit).fill).toBe(SOLID);
    expect(getComputedStyle(lit).stroke).toBe(BORDER);
    expect(getComputedStyle(lit).strokeWidth).toBe(getComputedStyle(empty).strokeWidth);
  });

  it('keeps the lit color while it is valid', () => {
    const { container } = render(
      <div style={TONES}>
        <Rating aria-label="Supplier rating" defaultValue={2} />
      </div>,
    );

    expect(getComputedStyle(container.querySelector('[data-part-fill] svg')!).fill).toBe(LIT);
  });
});
