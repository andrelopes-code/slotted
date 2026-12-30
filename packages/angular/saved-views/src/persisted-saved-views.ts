import {
  DestroyRef,
  effect,
  inject,
  signal,
  type Injector,
  type WritableSignal,
} from '@angular/core';
import {
  parseGridView,
  parseSavedViews,
  SAVED_VIEWS_VERSION,
  serializeSavedViews,
  withActiveView,
  type GridColumn,
  type GridView,
  type GridViewStorage,
  type SavedViewsState,
} from '@slotted/core/grid';
import { storedText } from '@slotted/core/state';

export interface PersistedSavedViewsOptions {
  /** The entry the views are kept under. */
  readonly key: string;
  /** Default `window.localStorage`; `null` keeps the views in memory only. */
  readonly storage?: GridViewStorage | null | undefined;
  /** The model, so the default view a visit opens on is parsed against it. */
  readonly columns?: readonly GridColumn<never>[] | undefined;
  /** Required outside an injection context. */
  readonly injector?: Injector | undefined;
}

export interface PersistedSavedViews {
  /** Bind with `[(state)]`. */
  readonly state: WritableSignal<SavedViewsState>;
  /**
   * The default view this visit opened on, when the store held no view in use
   * and a default: the state already names it as active, and the grid still
   * has to be given it once. `null` otherwise.
   */
  readonly openedDefault: GridView | null;
}

/**
 * A reader's saved views, kept across visits: read once from the store with
 * `parseSavedViews` — which is total, so a malformed entry is no views — and
 * written with `serializeSavedViews` after every change. A store that holds
 * no view in use and a default opens the visit on the default. Views another
 * tab saved are taken as they are written, and the view in use here stays in
 * use.
 */
export function persistedSavedViews({
  key,
  storage,
  columns,
  injector,
}: PersistedSavedViewsOptions): PersistedSavedViews {
  const entry = storedText(storage, key, SAVED_VIEWS_VERSION);
  let held = parseSavedViews(entry.read());
  let openedDefault: GridView | null = null;
  if (held.activeId === null && held.defaultId !== null) {
    const opened = held.views.find((view) => view.id === held.defaultId);
    held = withActiveView(held, held.defaultId);
    openedDefault = opened ? parseGridView(opened.view, columns) : null;
  }
  const state = signal<SavedViewsState>(held);

  /* What was read, here or after another tab wrote, is not written back. */
  effect(
    () => {
      const current = state();
      if (current === held) return;

      held = current;
      entry.write(serializeSavedViews(current));
    },
    injector ? { injector } : undefined,
  );

  const unwatch = entry.watch(() => {
    held = withActiveView(parseSavedViews(entry.read()), state().activeId);
    state.set(held);
  });
  (injector?.get(DestroyRef) ?? inject(DestroyRef)).onDestroy(unwatch);

  return { state, openedDefault };
}
