import type { CSSProperties } from 'react';

import { FOCUSES, FONTS, type Appearance, type Focus, type Font } from '../lib/appearance';
import { BORDERS, DENSITIES, RADII, WEIGHTS } from '../lib/appearance-options';

interface Tile<T> {
  value: T;
  label: string;
  sample: string;
  style: CSSProperties;
}

export const RADIUS_SEGMENTS = RADII.map((radius) => ({
  value: String(radius),
  label: String(radius),
}));

export const FONT_TILES: readonly Tile<Font>[] = FONTS.map((font) => ({
  value: font.value,
  label: font.label,
  sample: 'Aa',
  style: { '--sample-font': font.stack } as CSSProperties,
}));

/* Each tile draws a focused field with the style's own offset and shadow. */
export const FOCUS_TILES: readonly Tile<Focus>[] = FOCUSES.map((focus) => ({
  value: focus.value,
  label: focus.label,
  sample: '',
  style: {
    '--sample-focus-offset': focus.offset,
    '--sample-focus-geometry': focus.geometry,
  } as CSSProperties,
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
