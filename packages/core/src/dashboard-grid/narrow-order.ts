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
 * the layout does not hold is stored while hidden, at the cell the expanded
 * class draws it in; shown again, its entry is dropped when that cell is still
 * the one the expanded class would give it.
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

  const { hidden: _hidden, ...shown } = stored;
  const without = layout.filter((item) => item !== stored);
  const drawn = materializeLayout(without, widgets, grid).find((item) => item.key === key);

  return drawn !== undefined && sameCell(drawn, shown)
    ? without
    : layout.map((item) => (item === stored ? shown : item));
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

  return [...layout, { key, x: drawn.x, y: drawn.y, w: drawn.w, h: drawn.h, hidden: true }];
}

function sameCell(a: DashboardLayoutItem, b: DashboardLayoutItem): boolean {
  return a.x === b.x && a.y === b.y && a.w === b.w && a.h === b.h;
}
