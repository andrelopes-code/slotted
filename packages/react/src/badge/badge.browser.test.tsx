import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { contrast, pixel } from '../test/contrast';
import { DEFAULT_THEME_TONES } from '../test/default-theme-tones';
import { Badge, BadgeAnchor } from './index';

const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();

/**
 * The corner is the host's. A flex column stretches its items, and a frame
 * stretched past its host carries the badge to the corner of the column.
 */
describe('an anchored badge in a layout that stretches its items', () => {
  it.each(['column', 'row'] as const)('stays on the corner of its host in a %s', (direction) => {
    render(
      <div style={{ display: 'flex', flexDirection: direction, blockSize: 200, inlineSize: 300 }}>
        <BadgeAnchor placement="bottom-end">
          <span data-host="" style={{ blockSize: 40, inlineSize: 40 }} />
          <Badge count={3} />
        </BadgeAnchor>
      </div>,
    );

    const host = box('[data-host]');
    const badge = box('[data-ui="badge"][data-part="root"]');

    expect(badge.left + badge.width / 2).toBeCloseTo(host.right, 0);
    expect(badge.top + badge.height / 2).toBeCloseTo(host.bottom, 0);
  });
});

/** A badge taller than the line of a title pushed what is under it away. */
describe('an inline badge beside a title', () => {
  it.each(
    (['0.75rem', '1rem', '1.5rem'] as const).flatMap((fontSize) =>
      (['sm', 'md', 'lg'] as const).flatMap((size) =>
        (['pill', 'square', 'dot'] as const).map((shape) => ({ fontSize, shape, size })),
      ),
    ),
  )('keeps the line of a $fontSize title at $size, $shape', ({ fontSize, shape, size }) => {
    const { container } = render(
      <div style={{ fontSize, lineHeight: 1.4 }}>
        <div>
          Title{' '}
          <Badge inline shape={shape} size={size}>
            New
          </Badge>
        </div>
        <div>Title</div>
        <div style={{ alignItems: 'center', display: 'flex' }}>
          Title
          <Badge inline shape={shape} size={size}>
            New
          </Badge>
        </div>
      </div>,
    );
    const [line, plain, row] = [...container.firstElementChild!.children].map((element) =>
      element.getBoundingClientRect(),
    ) as [DOMRect, DOMRect, DOMRect];
    const [badge, inRow] = [...container.querySelectorAll('[data-ui="badge"]')].map((element) =>
      element.getBoundingClientRect(),
    ) as [DOMRect, DOMRect];

    expect(Math.abs(line.height - plain.height)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(row.height - plain.height)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(badge.top + badge.height / 2 - (line.top + line.height / 2))).toBeLessThan(1);
    expect(inRow.height).toBeLessThanOrEqual(plain.height + 0.5);
  });
});

/** The hue of a color in degrees, from its sRGB channels. */
function hue(color: string) {
  const [r, g, b] = pixel(color).map((value) => value / 255) as [number, number, number];
  const max = Math.max(r, g, b);
  const span = max - Math.min(r, g, b);
  if (span === 0) return 0;

  const sector =
    max === r ? (g - b) / span + 6 : max === g ? (b - r) / span + 2 : (r - g) / span + 4;

  return (sector * 60) % 360;
}

/**
 * A dot is a graphic, so WCAG 2.2 1.4.11 holds its boundary to 3:1 against the
 * surface. The rim used to be `--slotted-border-strong` on every dot: a grey
 * ring around a green or red disc. The rim is now the tone's `text` role, the
 * one tone color the theme holds to the text ratio on every surface (the
 * `solid` fill is not held to anything: `warning` measures 1.47:1 in `light`).
 * A neutral dot keeps the neutral rim.
 */
describe('a dot badge', () => {
  it.each(
    (['light', 'dark', 'high-contrast'] as const).flatMap((scheme) =>
      (['accent', 'secondary', 'info', 'success', 'warning', 'danger'] as const).flatMap((tone) =>
        (['solid', 'soft', 'outline'] as const).map((variant) => ({ scheme, tone, variant })),
      ),
    ),
  )('holds 3:1 in its own hue: $scheme $tone $variant', ({ scheme, tone, variant }) => {
    const tokens = DEFAULT_THEME_TONES[scheme];
    const { container } = render(
      <div style={{ ...tokens, background: 'var(--slotted-surface)' }}>
        <Badge shape="dot" tone={tone} variant={variant}>
          Online
        </Badge>
      </div>,
    );
    const surface = getComputedStyle(container.firstElementChild!).backgroundColor;
    const rim = getComputedStyle(container.querySelector('[data-ui="badge"]')!).borderTopColor;

    expect(contrast(rim, surface)).toBeGreaterThanOrEqual(3);

    if (tone === 'secondary') return;

    const own = hue(tokens[`--slotted-tone-${tone}-solid`]);
    const apart = Math.abs(hue(rim) - own);
    expect(Math.min(apart, 360 - apart)).toBeLessThan(20);
  });
});
