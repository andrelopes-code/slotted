import { serializeQuery, type GridQuery } from '@slotted/core/grid';
import { useCallback, useEffect, useRef, useState } from 'react';

import type { DataGridDataSource, DataGridDataSourceResult } from './data-grid.types';

const DEFAULT_CACHE_SIZE = 20;

export interface SourcedRows<Row> {
  readonly rows: readonly Row[];
  readonly total: number | undefined;
  readonly hasMore: boolean | undefined;
  readonly loading: boolean;
  readonly error: string | null;
  /** The same query again, after a failure. */
  readonly retry: () => void;
  /** The cache dropped and the query asked again. */
  readonly reload: () => void;
}

const EMPTY: readonly never[] = [];

/**
 * The grid asking for its own rows: one request per query, the one before
 * it aborted, the answer kept by the query's text so a page the reader comes
 * back to is on screen at once. Another `source` object is another set of rows:
 * what the one before answered is dropped, kept pages included. A rejection
 * that is not an abort is the error state, with the message the source threw.
 */
export function useDataSource<Row>(
  source: DataGridDataSource<Row> | undefined,
  query: GridQuery,
): SourcedRows<Row> {
  const [held, setHeld] = useState<{
    source: DataGridDataSource<Row> | undefined;
    result: DataGridDataSourceResult<Row> | null;
    loading: boolean;
    error: string | null;
  }>({ source, result: null, loading: source !== undefined, error: null });
  const cache = useRef({ source, answers: new Map<string, DataGridDataSourceResult<Row>>() });
  const [attempt, setAttempt] = useState(0);
  const key = source ? serializeQuery(query) : null;

  useEffect(() => {
    if (!source || key === null) return;
    if (cache.current.source !== source) cache.current = { source, answers: new Map() };

    const answers = cache.current.answers;
    const cached = answers.get(key);
    if (cached) {
      setHeld({ source, result: cached, loading: false, error: null });
      return;
    }

    const own = new AbortController();
    setHeld((current) => ({
      source,
      result: current.source === source ? current.result : null,
      loading: true,
      error: null,
    }));
    source.getRows(query, { signal: own.signal }).then(
      (result) => {
        if (own.signal.aborted) return;
        const size = source.cacheSize ?? DEFAULT_CACHE_SIZE;
        if (size > 0) {
          answers.set(key, result);
          while (answers.size > size) {
            const oldest = answers.keys().next().value;
            if (oldest === undefined) break;
            answers.delete(oldest);
          }
        }
        setHeld({ source, result, loading: false, error: null });
      },
      (reason: unknown) => {
        if (own.signal.aborted) return;
        const message = reason instanceof Error ? reason.message : String(reason);
        setHeld((current) => ({ ...current, loading: false, error: message }));
      },
    );

    return () => own.abort();
  }, [source, key, attempt]);

  /* The render that brings another source already draws none of the rows before it. */
  const state =
    held.source === source ? held : { result: null, loading: source !== undefined, error: null };

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  const reload = useCallback(() => {
    cache.current.answers.clear();
    setAttempt((count) => count + 1);
  }, []);

  return {
    rows: state.result?.rows ?? EMPTY,
    total: state.result?.total,
    hasMore: state.result?.hasMore,
    loading: state.loading,
    error: state.error,
    retry,
    reload,
  };
}
