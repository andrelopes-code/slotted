import {
  parseGridView,
  parseSavedViews,
  SAVED_VIEWS_VERSION,
  serializeSavedViews,
  withActiveView,
  type GridView,
  type SavedViewsState,
} from '@slotted/core/grid';
import { storedText } from '@slotted/core/state';
import { useCallback, useEffect, useMemo, useState } from 'react';

import type { PersistedSavedViews, UsePersistedSavedViewsOptions } from './saved-views.types';

/**
 * A reader's saved views, kept across visits: read from the store when the
 * hook mounts and when `key` changes, with `parseSavedViews` — which is total,
 * so a malformed entry is no views — and written with `serializeSavedViews` on
 * every change. A store that holds no view in use and a default opens the visit
 * on the default. Views another tab saved are taken as they are written, and
 * the view in use here stays in use.
 */
export function usePersistedSavedViews({
  key,
  storage,
  columns,
}: UsePersistedSavedViewsOptions): PersistedSavedViews {
  const entry = useMemo(() => storedText(storage, key, SAVED_VIEWS_VERSION), [storage, key]);

  const open = (): { key: string; state: SavedViewsState; openedDefault: GridView | null } => {
    const read = parseSavedViews(entry.read());
    if (read.activeId !== null || read.defaultId === null) {
      return { key, state: read, openedDefault: null };
    }

    const opened = read.views.find((view) => view.id === read.defaultId);

    return {
      key,
      state: withActiveView(read, read.defaultId),
      openedDefault: opened ? parseGridView(opened.view, columns) : null,
    };
  };
  const [held, setHeld] = useState(open);
  /* Another reader's entry: what was held is not theirs, and is not drawn once more. */
  if (held.key !== key) setHeld(open());

  useEffect(
    () =>
      entry.watch(() => {
        const stored = parseSavedViews(entry.read());
        setHeld((current) => ({
          ...current,
          state: withActiveView(stored, current.state.activeId),
        }));
      }),
    [entry],
  );

  const onStateChange = useCallback(
    (state: SavedViewsState) => {
      setHeld((current) => ({ ...current, state }));
      entry.write(serializeSavedViews(state));
    },
    [entry],
  );

  return { state: held.state, onStateChange, openedDefault: held.openedDefault };
}
