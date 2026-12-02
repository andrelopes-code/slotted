import { inject, Injectable, InjectionToken } from '@angular/core';

/** How the rows are told apart. The vocabulary is `accordion`'s. */
export type ListVariant = 'plain' | 'ruled' | 'framed' | 'separated';

/** The room a row gets. Density is the application's choice; this is not. */
export type ListSize = 'sm' | 'md' | 'lg';

/**
 * What is painted in the marker column. It is a separate question from
 * `ordered`: an ordered set whose rows carry their own badges paints no number
 * and still reads in order.
 */
export type ListMarker = 'none' | 'bullet' | 'number';

/**
 * How a row's hover, pressed, selected and current grounds are drawn. `row`
 * runs them edge to edge of the list. `inset`, for a plain or ruled list inside
 * a container that pads its content, draws them as a rounded tile that reaches
 * past the content by `--slotted-list-fill-inset` on each side; the content
 * keeps the inline edge of the container. A framed or separated list keeps
 * `row`.
 */
export type ListFill = 'row' | 'inset';

/**
 * Whether each row lays out its own columns (`row`), or the list is one grid
 * whose rows share them (`shared`): the leading control, the leading visual,
 * the text, the end and the actions each stand in one column across the rows.
 */
export type ListColumns = 'row' | 'shared';

/**
 * Whether a row without `slListItemActions` keeps the actions column
 * (`reserve`) or runs its end to the row's edge (`auto`).
 */
export type ListActionsColumn = 'auto' | 'reserve';

export interface ListDefaults {
  actionsColumn: ListActionsColumn;
  columns: ListColumns;
  fill: ListFill;
  inset: boolean;
  marker: ListMarker;
  size: ListSize;
  variant: ListVariant;
}

const FALLBACK: ListDefaults = {
  actionsColumn: 'auto',
  columns: 'row',
  fill: 'row',
  inset: false,
  marker: 'none',
  size: 'md',
  variant: 'plain',
};

export const LIST_DEFAULTS = new InjectionToken<ListDefaults>('slotted list defaults', {
  providedIn: 'root',
  factory: () => FALLBACK,
});

/**
 * An application decides once how its lists are told apart and how much room a
 * row gets, rather than repeating four inputs on every list. A list that states
 * any of them itself still wins: an explicit input is never overridden by the
 * token.
 */
export function provideListDefaults(defaults: Partial<ListDefaults>) {
  return {
    provide: LIST_DEFAULTS,
    useFactory: (): ListDefaults => ({
      actionsColumn: defaults.actionsColumn ?? FALLBACK.actionsColumn,
      columns: defaults.columns ?? FALLBACK.columns,
      fill: defaults.fill ?? FALLBACK.fill,
      inset: defaults.inset ?? FALLBACK.inset,
      marker: defaults.marker ?? FALLBACK.marker,
      size: defaults.size ?? FALLBACK.size,
      variant: defaults.variant ?? FALLBACK.variant,
    }),
  };
}

/** What a list renders as here, before it states anything of its own. */
export function injectListDefaults(): ListDefaults {
  return inject(LIST_DEFAULTS);
}

/**
 * A group's heading names its own nested list, so the heading needs an id and
 * the id has to be the same string on the server and in the browser. A counter
 * held by the injector produces one; `Math.random` would not match for
 * hydration.
 */
@Injectable({ providedIn: 'root' })
export class SlListIdFactory {
  private count = 0;

  next() {
    this.count += 1;
    return `slotted-list-${this.count}`;
  }
}
