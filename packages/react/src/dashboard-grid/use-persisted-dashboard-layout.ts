import {
  DASHBOARD_LAYOUT_VERSION,
  parseDashboardLayout,
  serializeDashboardLayout,
  type DashboardLayout,
} from '@slotted/core/dashboard-grid';
import { storedText, type StoredText } from '@slotted/core/state';
import { useCallback, useEffect, useMemo, useState } from 'react';

import type {
  PersistedDashboardLayout,
  UsePersistedDashboardLayoutOptions,
} from './dashboard-grid.types';

const EMPTY: DashboardLayout = [];

/**
 * The reader's layout, kept across visits: read from the store when the hook
 * mounts, when `key` changes and when another tab wrote it, and written on
 * every change. Spread it on the grid: `layout`, `onLayoutChange`, and the
 * `defaultLayout` its Reset asks for.
 * A private window, a full quota or a blocked origin reads as nothing stored
 * and writes nothing, and the grid keeps working from the default. The
 * component itself never writes; the store and its key are the application's
 * to name.
 */
export function usePersistedDashboardLayout({
  key,
  storage,
  defaultLayout = EMPTY,
  subscribe,
}: UsePersistedDashboardLayoutOptions): PersistedDashboardLayout {
  const entry = useMemo(() => storedText(storage, key, DASHBOARD_LAYOUT_VERSION), [storage, key]);
  const [held, setHeld] = useState(() => ({ key, layout: readLayout(entry, defaultLayout) }));
  /* Another reader's entry: what was held is not theirs, and is not drawn once more. */
  if (held.key !== key) setHeld({ key, layout: readLayout(entry, defaultLayout) });

  /* A layout written to the store after mount — by another tab, or a server's
     copy that arrived and the application says so — is read again, and the
     mounted grid draws it without remounting. */
  useEffect(() => {
    const readAgain = () => setHeld({ key, layout: readLayout(entry, defaultLayout) });
    const unwatch = entry.watch(readAgain);
    const unsubscribe = subscribe?.(readAgain);

    return () => {
      unwatch();
      unsubscribe?.();
    };
  }, [defaultLayout, entry, key, subscribe]);

  const onLayoutChange = useCallback(
    (layout: DashboardLayout) => {
      setHeld({ key, layout });
      entry.write(serializeDashboardLayout(layout));
    },
    [entry, key],
  );

  const clear = useCallback(() => {
    setHeld({ key, layout: defaultLayout });
    entry.remove();
  }, [defaultLayout, entry, key]);

  return { layout: held.layout, defaultLayout, onLayoutChange, clear };
}

/** What the entry holds, or the default when it holds no layout. */
function readLayout(entry: StoredText, defaultLayout: DashboardLayout): DashboardLayout {
  const text = entry.read();

  return (text === null ? null : parseDashboardLayout(text)) ?? defaultLayout;
}
