import {
  DestroyRef,
  effect,
  inject,
  signal,
  type Injector,
  type WritableSignal,
} from '@angular/core';
import {
  DASHBOARD_LAYOUT_VERSION,
  parseDashboardLayout,
  serializeDashboardLayout,
  type DashboardLayout,
} from '@slotted/core/dashboard-grid';
import { storedText } from '@slotted/core/state';

export interface DashboardLayoutStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface PersistedDashboardLayoutOptions {
  /** The key the layout is stored under. */
  readonly key: string;
  /** Default `localStorage`, when the platform has it. */
  readonly storage?: DashboardLayoutStorage | null | undefined;
  /** What the grid shows when nothing is stored. Default: every widget at its defaults. */
  readonly defaultLayout?: DashboardLayout | undefined;
  /** Needed outside an injection context, as `effect` is. */
  readonly injector?: Injector | undefined;
  /**
   * Tells the layout the store changed after it was read (a server's copy
   * written to it once the request answered): on each call the key is read
   * again and `layout` takes what it holds, or the default when it cannot be
   * read, without writing it back. Returns the unsubscribe, called when the
   * injector is destroyed.
   */
  readonly subscribe?: ((onChange: () => void) => () => void) | undefined;
}

export interface PersistedDashboardLayout {
  /** Bind with `[(layout)]`: it is read once from the store and written after every change. */
  readonly layout: WritableSignal<DashboardLayout>;
  /** The layout given here; bind it to the grid's `defaultLayout`, which its Reset asks for. */
  readonly defaultLayout: DashboardLayout;
  /** Forgets what is stored and returns to the default. */
  clear(): void;
}

/**
 * The reader's layout, kept across visits, and read again when another tab
 * wrote it. A private window, a full quota or a blocked origin reads as nothing
 * stored and writes nothing. The component itself never writes; the store and
 * its key are the application's to name.
 */
export function persistedDashboardLayout({
  key,
  storage,
  defaultLayout = [],
  injector,
  subscribe,
}: PersistedDashboardLayoutOptions): PersistedDashboardLayout {
  const entry = storedText(storage, key, DASHBOARD_LAYOUT_VERSION);
  const read = () => {
    const text = entry.read();

    return (text === null ? null : parseDashboardLayout(text)) ?? defaultLayout;
  };

  /* What the store already holds: the value just read is not written back,
     so a reader who never changed anything stores nothing. An effect's first
     run is deferred, so this compares values rather than counting runs. */
  let held: DashboardLayout = read();
  const layout = signal<DashboardLayout>(held);
  effect(
    () => {
      const next = layout();
      if (next === held) return;

      held = next;
      entry.write(serializeDashboardLayout(next));
    },
    injector === undefined ? {} : { injector },
  );

  const readAgain = () => {
    held = read();
    layout.set(held);
  };
  const destroyRef = injector?.get(DestroyRef) ?? inject(DestroyRef);
  destroyRef.onDestroy(entry.watch(readAgain));
  if (subscribe !== undefined) destroyRef.onDestroy(subscribe(readAgain));

  return {
    layout,
    defaultLayout,
    clear() {
      entry.remove();
      held = defaultLayout;
      layout.set(defaultLayout);
    },
  };
}
