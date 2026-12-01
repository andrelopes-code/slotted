import { THEME_CHANGE_EVENT } from '@slotted/theme';

/**
 * The reader's appearance: the default theme's seeds and scales, rewritten on
 * every theme root of the page. The whole site follows, its own chrome
 * included, and every open layer reads the seeds again on the theme's change event.
 */
export interface Appearance {
  accent: string;
  neutral: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
  radius: number;
  pill: boolean;
  border: number;
  font: Font;
  textScale: number;
  weight: number;
  tracking: number;
  height: number;
  spacing: number;
  shadows: Shadows;
  ring: number;
  focus: Focus;
  motion: number;
}

export type Font =
  | 'geist'
  | 'system'
  | 'grotesque'
  | 'humanist'
  | 'rounded'
  | 'transitional'
  | 'oldstyle'
  | 'industrial'
  | 'mono';

export type Shadows = 'none' | 'default' | 'deep' | 'hard';
export type Focus = 'halo' | 'edge' | 'soft' | 'glow';
export type SeedKey = 'accent' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';

/** The default theme as shipped: the base every written declaration is measured against. */
export const THEME_APPEARANCE: Appearance = {
  accent: '',
  neutral: '',
  success: '',
  warning: '',
  danger: '',
  info: '',
  radius: 4,
  pill: false,
  border: 1,
  font: 'geist',
  textScale: 1,
  weight: 600,
  tracking: 0,
  height: 34,
  spacing: 1,
  shadows: 'default',
  ring: 2,
  focus: 'halo',
  motion: 1,
};

/**
 * The site's own appearance: the theme with a teal accent, black grays, 8px
 * corners and the focus ring drawn over a field's border.
 */
export const DEFAULT_APPEARANCE: Appearance = {
  ...THEME_APPEARANCE,
  accent: '#0d9488',
  neutral: '#000000',
  radius: 8,
  focus: 'edge',
};

/** The default theme's own seeds (`@slotted/themes` › default), in effect while a seed is empty. */
export const SEEDS: readonly { key: SeedKey; label: string; fallback: string }[] = [
  { key: 'accent', label: 'Accent', fallback: '#1d4ed8' },
  { key: 'neutral', label: 'Neutral', fallback: '#64748b' },
  { key: 'success', label: 'Success', fallback: '#15803d' },
  { key: 'warning', label: 'Warning', fallback: '#facc15' },
  { key: 'danger', label: 'Danger', fallback: '#dc2626' },
  { key: 'info', label: 'Info', fallback: 'oklch(0.6 0.15 255)' },
];

/**
 * Each type is a web face the site loads (`Base.astro`), then its system stack
 * after modernfontstacks.com. The system stacks alone drew the same installed
 * face for several types — Calibri for both Humanist and Rounded on Windows,
 * the default sans for most of them on Linux and Android. A face downloads
 * only once text is drawn in it. System is the one type that is the machine's.
 */
export const FONTS: readonly { value: Font; label: string; stack: string }[] = [
  {
    value: 'geist',
    label: 'Geist',
    stack: "'Geist Variable', ui-sans-serif, system-ui, sans-serif",
  },
  {
    value: 'system',
    label: 'System',
    stack: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  },
  {
    value: 'grotesque',
    label: 'Grotesque',
    stack:
      "'Inter Variable', Inter, Roboto, 'Helvetica Neue', 'Arial Nova', 'Nimbus Sans', Arial, sans-serif",
  },
  {
    value: 'humanist',
    label: 'Humanist',
    stack:
      "'Source Sans 3 Variable', Seravek, 'Gill Sans Nova', Ubuntu, Calibri, 'DejaVu Sans', sans-serif",
  },
  {
    value: 'rounded',
    label: 'Rounded',
    stack: [
      "'Nunito Variable'",
      'ui-rounded',
      "'Hiragino Maru Gothic ProN'",
      'Quicksand',
      'Comfortaa',
      'Manjari',
      "'Arial Rounded MT'",
      "'Arial Rounded MT Bold'",
      'sans-serif',
    ].join(', '),
  },
  {
    value: 'transitional',
    label: 'Transitional',
    stack: "'Source Serif 4 Variable', Charter, 'Bitstream Charter', 'Sitka Text', Cambria, serif",
  },
  {
    value: 'oldstyle',
    label: 'Old style',
    stack:
      "'EB Garamond Variable', 'Iowan Old Style', 'Palatino Linotype', 'URW Palladio L', serif",
  },
  {
    value: 'industrial',
    label: 'Industrial',
    /* A DIN-like grotesk of normal width, not a narrow face: a narrow face sets
       "Publish invoice" at 700 and 13 pixels 78 pixels wide, Barlow 86 and
       Geist, which ends the stack, 99. */
    stack: [
      'Barlow',
      'Bahnschrift',
      "'DIN Alternate'",
      "'D-DIN'",
      "'Franklin Gothic Medium'",
      "'Geist Variable'",
      'sans-serif',
    ].join(', '),
  },
  { value: 'mono', label: 'Mono', stack: "'Geist Mono Variable', ui-monospace, monospace" },
];

export const SHADOWS: readonly { value: Shadows; label: string }[] = [
  { value: 'none', label: 'Flat' },
  { value: 'default', label: 'Soft' },
  { value: 'deep', label: 'Deep' },
  { value: 'hard', label: 'Hard' },
];

/**
 * How a focused field draws its ring: the distance between the frame and the
 * outline (`--slotted-control-focus-ring-offset`), and the shadow under it
 * (`--slotted-control-shadow-focus-geometry`), which every field paints in the
 * ring's color. Buttons and the other controls keep their own ring.
 */
export interface FocusStyle {
  value: Focus;
  label: string;
  offset: string;
  geometry: string;
}

/* The outline over the field's border, the documented flush ring. */
const BORDER_EDGE = 'calc(var(--slotted-control-border-width) * -1)';

export const FOCUSES: readonly FocusStyle[] = [
  /* The theme's own: the ring off the frame, over a lift in the ring's color. */
  {
    value: 'halo',
    label: 'Halo',
    offset: 'var(--slotted-focus-ring-offset)',
    geometry: '0 1px 4px -1px',
  },
  /* The ring inside the frame, over the border: nothing outside the box changes. */
  {
    value: 'edge',
    label: 'Edge',
    offset: 'calc(var(--slotted-focus-ring-width) * -1)',
    geometry: '0 0 0 0',
  },
  /* The ring over the border, and a translucent band of its color around it. */
  {
    value: 'soft',
    label: 'Soft',
    offset: BORDER_EDGE,
    geometry: [
      '0 0 0 calc(var(--slotted-focus-ring-width) + 2px)',
      'color-mix(in oklab, var(--slotted-focus-ring-color) 28%, transparent),',
      '0 0 0 0',
    ].join(' '),
  },
  /* The ring over the border, and a blurred light of its color around it. */
  { value: 'glow', label: 'Glow', offset: BORDER_EDGE, geometry: '0 0 12px 0' },
];

/* Versioned: an appearance stored under the theme's own default would hide the site's. */
export const APPEARANCE_STORAGE_KEY = 'docs-appearance-v2';
export const APPEARANCE_CSS_KEY = 'docs-appearance-css-v2';
export const APPEARANCE_STYLE_ID = 'docs-appearance-style';

const SPACE_REM = [0.125, 0.25, 0.375, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4];
const FONT_REM = {
  xs: 0.75,
  sm: 0.8125,
  md: 0.875,
  lg: 1,
  xl: 1.125,
  '2xl': 1.25,
  '3xl': 1.5,
  '4xl': 2,
};
const DURATIONS_MS = { short: 120, medium: 200, long: 320 };
const DEEP_SHADOWS = {
  xs: '0 1px 2px rgb(0 0 0 / 0.14)',
  sm: '0 2px 6px -1px rgb(0 0 0 / 0.18), 0 1px 2px rgb(0 0 0 / 0.1)',
  md: '0 10px 20px -6px rgb(0 0 0 / 0.24), 0 2px 6px rgb(0 0 0 / 0.1)',
  lg: '0 24px 48px -12px rgb(0 0 0 / 0.32), 0 6px 12px rgb(0 0 0 / 0.12)',
};
/* Offset and unblurred, in the text color: the ink flips with the scheme. */
const HARD_SHADOWS = {
  xs: '1px 1px 0 var(--slotted-text)',
  sm: '2px 2px 0 var(--slotted-text)',
  md: '4px 4px 0 var(--slotted-text)',
  lg: '6px 6px 0 var(--slotted-text)',
};

/** The stored appearance; a value the current model does not hold falls back to the default. */
export function readAppearance(): Appearance {
  try {
    const stored = localStorage.getItem(APPEARANCE_STORAGE_KEY);
    if (stored) return sanitize(JSON.parse(stored) as Partial<Appearance>);
  } catch {
    /* Blocked or malformed storage leaves the theme default. */
  }

  return DEFAULT_APPEARANCE;
}

export function sameAppearance(a: Appearance, b: Appearance): boolean {
  return (Object.keys(DEFAULT_APPEARANCE) as (keyof Appearance)[]).every(
    (key) => a[key] === b[key],
  );
}

export function isDefaultAppearance(appearance: Appearance): boolean {
  return sameAppearance(appearance, DEFAULT_APPEARANCE);
}

/**
 * Writes the appearance on the page and stores it with its CSS, which the
 * inline script of the layout writes again before the next page paints.
 */
export function setAppearance(appearance: Appearance): void {
  const css = appearanceCss(appearance);
  const custom = neutralSource(appearance.neutral);
  const seeds = SEEDS.some(({ key }) => appearance[key] !== '');

  writeAppearance(css, seeds, custom);
  try {
    localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(appearance));
    localStorage.setItem(APPEARANCE_CSS_KEY, JSON.stringify({ css, seeds, custom }));
  } catch {
    /* The appearance then lasts until the page changes. */
  }
}

/** The rule that rewrites every theme root; empty for the theme default. */
export function appearanceCss(appearance: Appearance): string {
  const declarations = appearanceDeclarations(appearance);
  if (declarations.length === 0) return '';

  const body = declarations.map(([name, value]) => `${name}: ${value};`).join(' ');
  const invalid = invalidDeclarations(appearance)
    .map(([name, value]) => `${name}: ${value};`)
    .join(' ');

  return invalid
    ? `:root, [data-slotted-theme] { ${body} } [data-invalid] { ${invalid} }`
    : `:root, [data-slotted-theme] { ${body} }`;
}

/** The same rule, one declaration per line, for an application's stylesheet. */
export function appearanceStylesheet(appearance: Appearance): string {
  const declarations = appearanceDeclarations(appearance);
  const seeds = SEEDS.some(({ key }) => appearance[key] !== '');
  const note = seeds
    ? '/* Load after the theme. The theme root carries data-slotted-seeds. */'
    : '/* Load after the theme. */';

  const invalid = invalidDeclarations(appearance);
  const invalidRule = invalid.length
    ? [
        '',
        '/* Mixes the ring color, so it resolves again where an invalid control retargets it. */',
        '[data-invalid] {',
        ...invalid.map(([name, value]) => `  ${name}: ${value};`),
        '}',
      ]
    : [];

  return [
    note,
    ':root,',
    '[data-slotted-theme] {',
    ...declarations.map(([name, value]) => `  ${name}: ${value};`),
    '}',
    ...invalidRule,
    '',
  ].join('\n');
}

/** The custom properties one appearance changes, and only those. */
export function appearanceDeclarations(a: Appearance): [string, string][] {
  const d = THEME_APPEARANCE;
  const out: [string, string][] = [];

  for (const { key } of SEEDS) {
    if (a[key] !== '') out.push([`--slotted-seed-${key}`, a[key].toLowerCase()]);
  }

  if (a.radius !== d.radius) {
    out.push(
      ['--slotted-radius-xs', px(a.radius / 2)],
      ['--slotted-radius-sm', px(a.radius)],
      ['--slotted-radius-md', px(a.radius * 1.5)],
      ['--slotted-radius-lg', px(a.radius * 2)],
    );
  }

  if (a.pill) out.push(['--slotted-control-radius', '9999px']);
  if (a.border !== d.border) {
    out.push(
      ['--slotted-border-width-thin', px(a.border)],
      ['--slotted-border-width-medium', px(a.border + 0.5)],
    );
  }

  if (a.font !== d.font) out.push(['--slotted-font-family-sans', fontStack(a.font)]);
  if (a.textScale !== d.textScale) {
    for (const [step, rem] of Object.entries(FONT_REM)) {
      out.push([`--slotted-font-size-${step}`, `${String(round(rem * a.textScale))}rem`]);
    }
  }

  if (a.weight !== d.weight) out.push(['--slotted-control-font-weight', String(a.weight)]);
  if (a.tracking !== d.tracking) {
    out.push(['--slotted-control-letter-spacing', `${String(a.tracking)}em`]);
  }

  if (a.height !== d.height || a.textScale !== d.textScale) out.push(...controlDeclarations(a));
  if (a.spacing !== d.spacing) {
    SPACE_REM.forEach((rem, index) => {
      out.push([`--slotted-space-${String(index + 1)}`, `${String(round(rem * a.spacing))}rem`]);
    });
  }

  if (a.shadows !== d.shadows) out.push(...shadowDeclarations(a.shadows));
  if (a.ring !== d.ring) out.push(['--slotted-focus-ring-width', px(a.ring)]);
  if (a.focus !== d.focus) out.push(...focusDeclarations(a.focus));
  if (a.motion !== d.motion) {
    for (const [step, ms] of Object.entries(DURATIONS_MS)) {
      out.push([
        `--slotted-duration-${step}`,
        a.motion === 0 ? '1ms' : `${String(Math.round(ms * a.motion))}ms`,
      ]);
    }
  }

  return out;
}

export function fontStack(font: Font): string {
  return FONTS.find((item) => item.value === font)?.stack ?? FONTS[0]?.stack ?? '';
}

/**
 * Whose neutral the page holds: none for the theme's own, `site` for the
 * site's black, `neutral` for one the reader chose. The site's palette follows
 * either seed; only a reader's seed replaces the site's dark ramp.
 */
export function neutralSource(neutral: string): string {
  if (neutral === '') return '';

  return neutral === DEFAULT_APPEARANCE.neutral ? 'site' : 'neutral';
}

/** Keeps the stored fields the model still holds, each with a value of its own kind. */
function sanitize(stored: Partial<Appearance>): Appearance {
  const out: Appearance = { ...DEFAULT_APPEARANCE };
  const target = out as unknown as Record<string, unknown>;

  for (const key of Object.keys(DEFAULT_APPEARANCE) as (keyof Appearance)[]) {
    const value = stored[key];
    if (typeof value === typeof DEFAULT_APPEARANCE[key]) target[key] = value;
  }

  if (!FONTS.some((item) => item.value === out.font)) out.font = DEFAULT_APPEARANCE.font;
  if (!SHADOWS.some((item) => item.value === out.shadows)) {
    out.shadows = DEFAULT_APPEARANCE.shadows;
  }

  if (!FOCUSES.some((item) => item.value === out.focus)) out.focus = DEFAULT_APPEARANCE.focus;

  return out;
}

/** The three control sizes, four pixels apart around the chosen medium height. */
function controlDeclarations(a: Appearance): [string, string][] {
  const sizes = { sm: a.height - 4, md: a.height, lg: a.height + 4 };
  const font = { sm: 12, md: a.height >= 30 ? 13 : 12, lg: a.height >= 30 ? 14 : 12 };
  const out: [string, string][] = [];

  for (const [size, height] of Object.entries(sizes) as ['sm' | 'md' | 'lg', number][]) {
    out.push(
      [`--slotted-control-height-${size}`, px(height)],
      [`--slotted-control-padding-inline-${size}`, px(Math.round(height * 0.38))],
      [`--slotted-control-inner-size-${size}`, px(Math.max(14, height - 10))],
      [`--slotted-control-font-size-${size}`, px(Math.round(font[size] * a.textScale))],
    );
  }

  return out;
}

function shadowDeclarations(shadows: Shadows): [string, string][] {
  /* A hard shadow is a block's edge printed in ink, so its outline is the same
     ink: grey lines under a black offset read as two styles at once. */
  if (shadows === 'hard') {
    return [
      ...Object.entries(HARD_SHADOWS).map(([step, value]): [string, string] => [
        `--slotted-shadow-${step}`,
        value,
      ]),
      ['--slotted-border-strong', 'var(--slotted-text)'],
      ['--slotted-border-subtle', 'var(--slotted-text)'],
      ['--slotted-control-border-color', 'var(--slotted-text)'],
      ['--slotted-control-shadow', HARD_SHADOWS.sm],
    ];
  }

  if (shadows === 'none') {
    return [
      ...(['xs', 'sm', 'md', 'lg'] as const).map((step): [string, string] => [
        `--slotted-shadow-${step}`,
        'none',
      ]),
      ['--slotted-control-shadow', 'none'],
    ];
  }

  return Object.entries(DEEP_SHADOWS).map(([step, value]): [string, string] => [
    `--slotted-shadow-${step}`,
    value,
  ]);
}

function focusDeclarations(focus: Focus): [string, string][] {
  const style = FOCUSES.find((item) => item.value === focus);
  if (!style) return [];

  return [
    ['--slotted-control-focus-ring-offset', style.offset],
    ['--slotted-control-shadow-focus-geometry', style.geometry],
  ];
}

/**
 * A geometry that names the ring color resolves it where it is declared, and an
 * invalid control retargets that color on itself (`docs/token-foundation.md`),
 * so the declaration is repeated there.
 */
function invalidDeclarations(a: Appearance): [string, string][] {
  if (!FOCUSES.find((item) => item.value === a.focus)?.geometry.includes('var(')) return [];

  return focusDeclarations(a.focus).filter(([name]) => name.endsWith('geometry'));
}

function writeAppearance(css: string, seeds: boolean, custom: string): void {
  const root = document.documentElement;
  let style = document.getElementById(APPEARANCE_STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = APPEARANCE_STYLE_ID;
    document.head.append(style);
  }

  style.textContent = css;
  root.toggleAttribute('data-slotted-seeds', seeds);
  if (custom) root.setAttribute('data-docs-custom', custom);
  else root.removeAttribute('data-docs-custom');

  /* The seeds changed without an attribute: an open layer reads them again. */
  document.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

function px(value: number): string {
  return `${String(round(value))}px`;
}

function round(value: number): number {
  return Math.round(value * 1000) / 1000;
}
