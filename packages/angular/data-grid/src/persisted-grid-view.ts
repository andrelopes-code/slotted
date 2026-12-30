import {
  DestroyRef,
  effect,
  inject,
  signal,
  type Injector,
  type WritableSignal,
} from '@angular/core';
import {
  emptyGridView,
  GRID_VIEW_VERSION,
  normalizeColumnState,
  parseGridView,
  serializeGridView,
  type GridColumn,
  type GridColumnState,
  type GridDensity,
  type GridQuery,
  type GridView,
  type GridViewOptions,
  type GridViewStorage,
} from '@slotted/core/grid';
import { storedText } from '@slotted/core/state';

export type { GridViewStorage } from '@slotted/core/grid';

export interface PersistedGridViewOptions<Row> extends GridViewOptions {
  /** The entry the view is kept under. */
  readonly key: string;
  /** The model, so a column it no longer has is dropped on read. */
  readonly columns: readonly GridColumn<Row>[];
  /** Default `window.localStorage`; `null` keeps the view in memory only. */
  readonly storage?: GridViewStorage | null | undefined;
  /** What the view is before anything was saved, and after `reset`. */
  readonly defaultQuery?: GridQuery | undefined;
  readonly defaultColumnState?: Partial<GridColumnState> | undefined;
  /** The density before anything was saved, and after `reset`. Default `null`: the page's. */
  readonly defaultDensity?: GridDensity | null | undefined;
  /** Required outside an injection context. */
  readonly injector?: Injector | undefined;
}

export interface PersistedGridView {
  /** Bind with `[(query)]`. */
  readonly query: WritableSignal<GridQuery>;
  /** Bind with `[(columnState)]`. */
  readonly columnState: WritableSignal<GridColumnState>;
  /** Bind with `[density]`; `null` inherits the page's density. */
  readonly density: WritableSignal<GridDensity | null>;
  /** Back to the defaults, and the entry removed. */
  reset(): void;
}

/**
 * The reader's view of a grid, kept across visits: the column state, the
 * query and the density, read once from the store and written after every
 * change. Three writable signals for the grid's bindings. The columns and the
 * density another tab saved are taken as they are written; the query stays this
 * page's, so a filter set in one tab does not move the rows of another. A
 * private window that refuses, a quota that is full and a server that has no
 * window all leave the view in memory.
 */
export function persistedGridView<Row>({
  key,
  columns,
  storage,
  defaultQuery,
  defaultColumnState,
  defaultDensity,
  injector,
  ...options
}: PersistedGridViewOptions<Row>): PersistedGridView {
  const entry = storedText(storage, key, GRID_VIEW_VERSION);
  const defaults: GridView = {
    columns: normalizeColumnState(defaultColumnState ?? null, columns),
    query: defaultQuery ?? emptyGridView(options.defaultPageSize).query,
    density: defaultDensity ?? null,
  };

  const read = (): GridView => {
    const text = entry.read();
    if (text === null || text === '') return defaults;

    const saved = parseGridView(text, columns, options);

    return {
      columns: saved.columns,
      /* A saved query with no page keeps the default's page: the page size is
         the application's, and an older entry may predate paging. */
      query:
        saved.query.page === null ? { ...saved.query, page: defaults.query.page } : saved.query,
      density: saved.density ?? defaults.density,
    };
  };

  /* What was read, or put back by a reset, is not written back. */
  let held = read();
  const query = signal<GridQuery>(held.query);
  const columnState = signal<GridColumnState>(held.columns);
  const density = signal<GridDensity | null>(held.density);
  const hold = (view: GridView) => {
    held = view;
    query.set(view.query);
    columnState.set(view.columns);
    density.set(view.density);
  };

  effect(
    () => {
      const view: GridView = { query: query(), columns: columnState(), density: density() };
      if (
        view.query === held.query &&
        view.columns === held.columns &&
        view.density === held.density
      ) {
        return;
      }

      held = view;
      entry.write(serializeGridView(view, columns, options));
    },
    injector ? { injector } : undefined,
  );

  const unwatch = entry.watch(() => hold({ ...read(), query: query() }));
  (injector?.get(DestroyRef) ?? inject(DestroyRef)).onDestroy(unwatch);

  return {
    query,
    columnState,
    density,
    /* The defaults are what an empty store means, so the entry goes rather
       than being rewritten as the defaults. */
    reset: () => {
      hold(defaults);
      entry.remove();
    },
  };
}
