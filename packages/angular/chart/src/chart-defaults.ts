import { inject, InjectionToken } from '@angular/core';
import type { ChartGrid } from '@slotted/core/chart';
import { inheritDefaults } from '@slotted/core';

export type ChartSize = 'sm' | 'md' | 'lg';
export type ChartVariant = 'plain' | 'card';
export type ChartPalette = 'categorical' | 'sequential' | 'focus';
export type ChartToolbar = 'visible' | 'hover' | 'none';
export type ChartRenderer = 'auto' | 'svg' | 'canvas';
export type ChartLegendOverflow = 'collapse' | 'wrap';
/**
 * Where the header draws the actions: on the title's line, on a row of their
 * own under the title, or under it only while the chart is 480 pixels wide or less.
 */
export type ChartActionsPlacement = 'inline' | 'below' | 'auto';

export interface ChartTooltipSettings {
  readonly sort?: 'none' | 'asc' | 'desc';
  readonly total?: boolean;
  readonly indicator?: 'dot' | 'line' | 'none';
}

/** What every chart in an application does before any of them states its own. */
export interface ChartDefaults {
  size?: ChartSize;
  variant?: ChartVariant;
  palette?: ChartPalette;
  toolbar?: ChartToolbar;
  renderer?: ChartRenderer;
  grid?: ChartGrid;
  legendOverflow?: ChartLegendOverflow;
  actionsPlacement?: ChartActionsPlacement;
  tooltip?: ChartTooltipSettings;
  animate?: boolean;
}

/**
 * The injection token that holds the defaults of every chart; set them with
 * `provideChartDefaults`.
 */
export const CHART_DEFAULTS_TOKEN = new InjectionToken<ChartDefaults>('slotted chart defaults', {
  providedIn: 'root',
  factory: (): ChartDefaults => ({}),
});

/**
 * An application decides once how its charts look — the tile or the plain
 * form, the palette, the toolbar — and every chart inherits the decision. A
 * chart that states any of them still wins: an explicit input is never
 * overridden by the token. The words and the locale come from the language in
 * force (`provideSlotted`).
 */
export function provideChartDefaults(defaults: ChartDefaults) {
  return {
    provide: CHART_DEFAULTS_TOKEN,
    useFactory: (): ChartDefaults =>
      inheritDefaults(
        inject(CHART_DEFAULTS_TOKEN, { skipSelf: true, optional: true }),
        {},
        defaults,
      ),
  };
}

/**
 * Reads the defaults `provideChartDefaults` set at this injector, for a
 * component that wraps a chart.
 */
export function injectChartDefaults(): ChartDefaults {
  return inject(CHART_DEFAULTS_TOKEN);
}
