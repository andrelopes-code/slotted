import type { CSSProperties } from 'react';

import { FONTS, type Appearance, type Font } from '../lib/appearance';
import { BORDERS, DENSITIES, RADII, WEIGHTS } from '../lib/appearance-options';

interface Tile<T> {
  value: T;
  label: string;
  sample: string;
  style: CSSProperties;
}

/* An empty sample draws a corner at the tile's `--corner` radius. */
export const RADIUS_TILES: readonly Tile<number>[] = RADII.map((radius) => ({
  value: radius,
  label: `${String(radius)}px`,
  sample: '',
  style: { '--corner': `${String(radius)}px` } as CSSProperties,
}));

export const FONT_TILES: readonly Tile<Font>[] = FONTS.map((font) => ({
  value: font.value,
  label: font.label,
  sample: 'Aa',
  style: { '--sample-font': font.stack } as CSSProperties,
}));

export const BORDER_SEGMENTS = BORDERS.map((width) => ({
  value: String(width),
  label: `${String(width)}px`,
}));

export const WEIGHT_SEGMENTS = WEIGHTS.map((weight) => ({
  value: String(weight.value),
  label: weight.label,
}));

export const DENSITY_SEGMENTS = DENSITIES.map((density) => ({
  value: density.label,
  label: density.label,
}));

/** The density whose height and spacing the appearance holds; empty for any other pair. */
export function densityOf(appearance: Appearance): string {
  const match = DENSITIES.find(
    (density) => density.height === appearance.height && density.spacing === appearance.spacing,
  );

  return match?.label ?? '';
}

export function densityValues(label: string): Partial<Appearance> {
  const density = DENSITIES.find((item) => item.label === label);

  return density ? { height: density.height, spacing: density.spacing } : {};
}
