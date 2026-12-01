import type { CSSProperties } from 'react';

import { fontStack, SEEDS, type Appearance } from '../lib/appearance';

/**
 * The custom properties of a preset's chip. Every seed is written, its own or
 * the theme's, so under `data-slotted-seeds` the recipe derives the preset's
 * real colors whatever appearance the page holds.
 */
export function specimenStyle(a: Appearance): CSSProperties {
  const seeds = SEEDS.map(({ key, fallback }) => [`--slotted-seed-${key}`, a[key] || fallback]);

  return {
    ...Object.fromEntries(seeds),
    '--specimen-font': fontStack(a.font),
    '--specimen-weight': a.weight,
    '--specimen-tracking': `${String(a.tracking)}em`,
    '--chip-radius': a.pill ? '999px' : `${String(a.radius)}px`,
  } as CSSProperties;
}
