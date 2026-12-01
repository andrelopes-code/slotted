import { DEFAULT_APPEARANCE, FOCUSES, FONTS, SHADOWS, type Appearance } from './appearance';

export interface Swatch {
  name: string;
  value: string;
}

export interface RangeSpec {
  key: 'textScale' | 'tracking' | 'height' | 'spacing' | 'ring' | 'motion';
  label: string;
  min: number;
  max: number;
  step: number;
  unit: string;
}

/** The bounds of a value written by hand, between or beyond an axis's stops. */
export interface NumberSpec {
  min: number;
  max: number;
  step: number;
  unit: string;
}

export type SectionKey = 'color' | 'shape' | 'type' | 'space' | 'depth';

/** Accent seeds at the 600–700 step of their hue; the empty value is the theme's own blue. */
export const ACCENTS: readonly Swatch[] = [
  { name: 'Blue', value: '' },
  { name: 'Indigo', value: '#4f46e5' },
  { name: 'Violet', value: '#7c3aed' },
  { name: 'Fuchsia', value: '#c026d3' },
  { name: 'Pink', value: '#db2777' },
  { name: 'Red', value: '#dc2626' },
  { name: 'Orange', value: '#ea580c' },
  { name: 'Amber', value: '#d97706' },
  { name: 'Green', value: '#16a34a' },
  { name: 'Teal', value: '#0d9488' },
  { name: 'Cyan', value: '#0891b2' },
  { name: 'Ink', value: '#18181b' },
];

/**
 * Neutral seeds: black, chroma 0, gives pure grays; the tinted ones sit at
 * oklch chroma 0.05. The recipe caps a derived gray's chroma
 * (0.006 on a surface, 0.035 on text), and a seed under those caps tints by less.
 */
export const NEUTRALS: readonly Swatch[] = [
  { name: 'Black', value: '#000000' },
  { name: 'Slate', value: '' },
  { name: 'Sand', value: '#856d52' },
  { name: 'Sage', value: '#5d7a62' },
  { name: 'Teal', value: '#4d7b7d' },
  { name: 'Mauve', value: '#7f6884' },
];

export const RADII = [0, 2, 4, 6, 8, 12] as const;
export const BORDERS = [1, 1.5, 2] as const;

export const WEIGHTS = [
  { value: 400, label: 'Regular' },
  { value: 500, label: 'Medium' },
  { value: 600, label: 'Semibold' },
  { value: 700, label: 'Bold' },
] as const;

export const CUSTOM: Readonly<Record<'radius' | 'border' | 'weight', NumberSpec>> = {
  radius: { min: 0, max: 32, step: 1, unit: 'px' },
  border: { min: 0, max: 4, step: 0.5, unit: 'px' },
  weight: { min: 100, max: 900, step: 50, unit: '' },
};

/** Control height and spacing together, the two values a density sets. */
export const DENSITIES = [
  { label: 'Dense', height: 26, spacing: 0.85 },
  { label: 'Compact', height: 30, spacing: 0.92 },
  { label: 'Default', height: 34, spacing: 1 },
  { label: 'Roomy', height: 40, spacing: 1.15 },
] as const;

export const RANGES: Readonly<Record<'type' | 'space' | 'depth', RangeSpec[]>> = {
  type: [
    { key: 'textScale', label: 'Text size', min: 0.875, max: 1.25, step: 0.025, unit: '×' },
    { key: 'tracking', label: 'Letter spacing', min: -0.03, max: 0.08, step: 0.01, unit: 'em' },
  ],
  space: [
    { key: 'height', label: 'Control height', min: 22, max: 48, step: 1, unit: 'px' },
    { key: 'spacing', label: 'Spacing', min: 0.75, max: 1.5, step: 0.05, unit: '×' },
  ],
  depth: [
    { key: 'ring', label: 'Focus ring', min: 1, max: 4, step: 0.5, unit: 'px' },
    { key: 'motion', label: 'Motion', min: 0, max: 3, step: 0.25, unit: '×' },
  ],
};

/** The fields each section of the inspector owns, and resets. */
export const SECTION_KEYS: Readonly<Record<SectionKey, (keyof Appearance)[]>> = {
  color: ['accent', 'neutral', 'success', 'warning', 'danger', 'info'],
  shape: ['radius', 'pill', 'border'],
  type: ['font', 'weight', 'textScale', 'tracking'],
  space: ['height', 'spacing'],
  depth: ['shadows', 'focus', 'ring', 'motion'],
};

export function sectionDefaults(section: SectionKey): Partial<Appearance> {
  return Object.fromEntries(SECTION_KEYS[section].map((key) => [key, DEFAULT_APPEARANCE[key]]));
}

export function isSectionDefault(appearance: Appearance, section: SectionKey): boolean {
  return SECTION_KEYS[section].every((key) => appearance[key] === DEFAULT_APPEARANCE[key]);
}

/**
 * A random appearance drawn from the inspector's own stops, so every axis
 * lands on a value a control can show. Hard shadows take square corners and
 * a 2px line, the only combination that draws them cleanly.
 */
export function shuffleAppearance(random: () => number = Math.random): Appearance {
  const shadows = pick(SHADOWS, random).value;
  const hard = shadows === 'hard';
  const density = pick(DENSITIES, random);

  return {
    ...DEFAULT_APPEARANCE,
    accent: pick(ACCENTS, random).value,
    neutral: pick(NEUTRALS, random).value,
    radius: hard ? 0 : pick(RADII, random),
    pill: !hard && random() < 0.3,
    border: hard ? 2 : pick(BORDERS, random),
    font: pick(FONTS, random).value,
    weight: pick(WEIGHTS, random).value,
    height: density.height,
    spacing: density.spacing,
    shadows,
    focus: pick(FOCUSES, random).value,
  };
}

function pick<T>(items: readonly T[], random: () => number): T {
  return items[Math.floor(random() * items.length)] as T;
}
