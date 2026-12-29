/**
 * The sentences of the edit status: one per gesture the grid offers now, in
 * its size class, on its pointers and for the widgets it draws. Both bindings
 * translate this one list, so the two status lines cannot drift.
 */

import type { DashboardSizeClass, DashboardTile } from './dashboard-grid';

export type DashboardEditSentence =
  | { readonly key: 'editStatusMove'; readonly values: { readonly by: 'card' | 'handle' } }
  | { readonly key: 'editStatusResize' }
  | { readonly key: 'editStatusHandle' }
  | {
      readonly key: 'editStatusKeys';
      readonly values: { readonly actions: 'move' | 'resize' | 'both' };
    };

export interface DashboardEditContext {
  /** The widgets on the grid; a hidden one offers nothing. */
  readonly tiles: readonly Pick<DashboardTile, 'hidden' | 'movable' | 'resizable' | 'removable'>[];
  readonly sizeClass: DashboardSizeClass;
  /** `(pointer: coarse)`: the primary pointer is a finger, which picks a widget up by its handle. */
  readonly coarse: boolean;
  /**
   * `(any-pointer: fine)`: a mouse or a trackpad is at hand. The keys are
   * named unless the only pointer is a finger, which comes without a keyboard.
   */
  readonly fine: boolean;
}

/**
 * The sentences that say how to edit a dashboard with the pointer and the
 * keyboard the reader has.
 */
export function editStatusSentences({
  tiles,
  sizeClass,
  coarse,
  fine,
}: DashboardEditContext): DashboardEditSentence[] {
  const shown = tiles.filter((tile) => !tile.hidden);
  const movable = shown.some((tile) => tile.movable);
  /* The compact class draws no edges and no size items. */
  const resizable = sizeClass !== 'compact' && shown.some((tile) => tile.resizable);
  const handled = movable || resizable || shown.some((tile) => tile.removable);
  const sentences: DashboardEditSentence[] = [];

  if (movable)
    sentences.push({ key: 'editStatusMove', values: { by: coarse ? 'handle' : 'card' } });

  if (resizable) sentences.push({ key: 'editStatusResize' });

  if (coarse && handled) sentences.push({ key: 'editStatusHandle' });

  if ((fine || !coarse) && (movable || resizable)) {
    let actions: 'move' | 'resize' | 'both' = 'both';
    if (!resizable) actions = 'move';
    else if (!movable) actions = 'resize';

    sentences.push({ key: 'editStatusKeys', values: { actions } });
  }

  return sentences;
}
