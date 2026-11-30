import type { CSSProperties } from 'react';

import { fontStack, SEEDS, type Appearance, type Shadows } from '../lib/appearance';

/* One shadow per depth, sized for a specimen 60px tall. */
const SPECIMEN_SHADOWS: Readonly<Record<Shadows, string>> = {
  none: 'none',
  default: '0 1px 3px rgb(0 0 0 / 0.1), 0 1px 2px rgb(0 0 0 / 0.06)',
  deep: '0 8px 16px -6px rgb(0 0 0 / 0.28), 0 2px 4px rgb(0 0 0 / 0.1)',
  hard: '3px 3px 0 var(--slotted-text)',
};

/**
 * The custom properties of a preset's specimen. Every seed is written, its
 * own or the theme's, so under `data-slotted-seeds` the recipe derives the
 * preset's real colors whatever appearance the page holds.
 */
export function specimenStyle(a: Appearance): CSSProperties {
  const seeds = SEEDS.map(({ key, fallback }) => [`--slotted-seed-${key}`, a[key] || fallback]);

  return {
    ...Object.fromEntries(seeds),
    '--specimen-font': fontStack(a.font),
    '--specimen-weight': a.weight,
    '--specimen-tracking': `${String(a.tracking)}em`,
    '--specimen-radius': `${String(a.radius * 1.5)}px`,
    '--specimen-control-radius': a.pill ? '999px' : `${String(a.radius)}px`,
    '--specimen-border': `${String(a.border)}px`,
    '--specimen-shadow': SPECIMEN_SHADOWS[a.shadows],
  } as CSSProperties;
}
