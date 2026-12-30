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
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import type { DataGridColumnStateRequest, DataGridQueryRequest } from './data-grid.types';

export type { GridViewStorage } from '@slotted/core/grid';

export interface UsePersistedGridViewOptions<Row> extends GridViewOptions {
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
}

export interface PersistedGridView {
  readonly query: GridQuery;
  readonly onQueryChange: (query: GridQuery, request: DataGridQueryRequest) => void;
  readonly columnState: GridColumnState;
  readonly onColumnStateChange: (
    state: GridColumnState,
    request: DataGridColumnStateRequest,
  ) => void;
  /** Pass to the grid's `density`; `null` inherits the page's density. */
  readonly density: GridDensity | null;
  /** Wire to the control that picks the density. */
  readonly onDensityChange: (density: GridDensity | null) => void;
  /** Replaces the whole view in one write: what applying a saved view does. */
  readonly setView: (view: GridView) => void;
  /** Back to the defaults, and the entry removed. */
  readonly reset: () => void;
}

/**
 * The reader's view of a grid, kept across visits: the column state, the
 * query and the density, read from the store when the hook mounts and when
 * `key` changes, and written on every change. Pass `reset` and
 * `onDensityChange` to the controls that call them and spread the rest on the
 * grid. The columns and the density another tab saved are taken as they are
 * written; the query stays this page's, so a filter set in one tab does not
 * move the rows of another. A private window that refuses, a quota that is full
 * and a server that has no window all leave the view in memory.
 */
export function usePersistedGridView<Row>({
  key,
  columns,
  storage,
  defaultQuery,
  defaultColumnState,
  defaultDensity,
  ...options
}: UsePersistedGridViewOptions<Row>): PersistedGridView {
  const entry = useMemo(() => storedText(storage, key, GRID_VIEW_VERSION), [storage, key]);
  const defaults = useMemo<GridView>(
    () => ({
      columns: normalizeColumnState(defaultColumnState ?? null, columns),
      query: defaultQuery ?? emptyGridView(options.defaultPageSize).query,
      density: defaultDensity ?? null,
    }),
    [key],
  );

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
  const [held, setHeld] = useState(() => ({ key, view: read() }));
  /* Another reader's entry: what was held is not theirs, and is not drawn once more. */
  if (held.key !== key) setHeld({ key, view: read() });
  const view = held.view;

  const latest = useRef({ key, columns, options, entry, defaults, read, view });
  latest.current = { key, columns, options, entry, defaults, read, view };

  useEffect(
    () =>
      entry.watch(() => {
        const stored = latest.current.read();
        setHeld((current) => ({
          ...current,
          view: { ...stored, query: current.view.query },
        }));
      }),
    [entry],
  );

  /* Two changes in one event each start from the other, before any render. */
  const change = useCallback((changes: Partial<GridView>) => {
    const now = latest.current;
    const next = { ...now.view, ...changes };
    now.view = next;
    setHeld({ key: now.key, view: next });
    now.entry.write(serializeGridView(next, now.columns, now.options));
  }, []);

  const onQueryChange = useCallback((query: GridQuery) => change({ query }), [change]);
  const onColumnStateChange = useCallback(
    (state: GridColumnState) => change({ columns: state }),
    [change],
  );
  const onDensityChange = useCallback(
    (density: GridDensity | null) => change({ density }),
    [change],
  );
  /* The defaults are what an empty store means, so the entry goes rather
     than being rewritten as the defaults. */
  const reset = useCallback(() => {
    const now = latest.current;
    now.view = now.defaults;
    setHeld({ key: now.key, view: now.defaults });
    now.entry.remove();
  }, []);

  return {
    query: view.query,
    onQueryChange,
    columnState: view.columns,
    onColumnStateChange,
    density: view.density,
    onDensityChange,
    setView: change,
    reset,
  };
}
