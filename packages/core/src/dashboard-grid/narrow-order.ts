/**
 * A grid drawn in the order of its children below the expanded class
 * (`narrowOrder: 'children'`). The medium and compact classes flow the visible
 * widgets in the order the page wrote them and ignore the stored cells, which
 * belong to the expanded class alone. Nothing done in a narrow class may
 * rearrange that class: a widget there cannot be moved or resized, and a hide
 * or a show changes its own entry and no other.
 */

import {
  materializeLayout,
  type DashboardColumns,
  type DashboardLayout,
  type DashboardLayoutItem,
  type DashboardTile,
  type DashboardWidgetSpec,
} from './dashboard-grid';

/**
 * The tiles a narrow class draws: the visible ones in the order of `widgets`,
 * neither movable nor resizable, then the hidden ones.
 */
export function inChildOrder(
  tiles: readonly DashboardTile[],
  widgets: readonly DashboardWidgetSpec[],
): DashboardTile[] {
  const order = new Map(widgets.map((widget, index) => [widget.key, index]));
  const position = (tile: DashboardTile) => order.get(tile.key) ?? order.size;
  const visible = tiles
    .filter((tile) => !tile.hidden)
    .sort((a, b) => position(a) - position(b))
    .map((tile) => ({ ...tile, movable: false, resizable: false }));

  return [...visible, ...tiles.filter((tile) => tile.hidden)];
}

/**
 * Hides or shows one widget and leaves every other entry as stored. A widget
 * the layout does not hold is stored only while hidden: its entry carries
 * `auto`, and the show drops it.
 */
export function setTileHiddenInPlace(
  layout: DashboardLayout,
  widgets: readonly DashboardWidgetSpec[],
  grid: DashboardColumns,
  key: string,
  hidden: boolean,
): DashboardLayout {
  const spec = widgets.find((widget) => widget.key === key);
  if (spec === undefined || (hidden && spec.removable === false)) return layout;

  const stored = layout.find((item) => item.key === key);
  if (hidden) return hide(layout, widgets, grid, stored, key);

  if (stored?.hidden !== true) return layout;

  if (stored.auto === true) return layout.filter((item) => item !== stored);

  const { hidden: _hidden, ...shown } = stored;

  return layout.map((item) => (item === stored ? shown : item));
}

function hide(
  layout: DashboardLayout,
  widgets: readonly DashboardWidgetSpec[],
  grid: DashboardColumns,
  stored: DashboardLayoutItem | undefined,
  key: string,
): DashboardLayout {
  if (stored?.hidden === true) return layout;

  if (stored !== undefined) {
    return layout.map((item) => (item === stored ? { ...item, hidden: true } : item));
  }

  const drawn = materializeLayout(layout, widgets, grid).find((item) => item.key === key);
  if (drawn === undefined) return layout;

  return [
    ...layout,
    { key, x: drawn.x, y: drawn.y, w: drawn.w, h: drawn.h, hidden: true, auto: true },
  ];
}
