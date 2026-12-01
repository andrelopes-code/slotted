import { describe, expect, it } from 'vitest';

import {
  materializeLayout,
  parseDashboardLayout,
  resolveColumns,
  resolveTiles,
  serializeDashboardLayout,
  type DashboardLayout,
} from './dashboard-grid';
import { inChildOrder, setTileHiddenInPlace } from './narrow-order';

const grid = resolveColumns(undefined);
/* The reproduction of the finding: `c` and `a` stored, `b` and `d` not. */
const layout: DashboardLayout = [
  { key: 'c', x: 0, y: 0, w: 6, h: 4 },
  { key: 'a', x: 8, y: 9, w: 4, h: 8 },
];
const widgets = ['a', 'b', 'c', 'd'].map((key) => ({ key }));

describe('inChildOrder', () => {
  it('draws the visible widgets in the order of the children, hidden ones last', () => {
    const tiles = resolveTiles(
      [...layout, { key: 'b', x: 0, y: 20, w: 4, h: 2, hidden: true }],
      widgets,
      grid,
    );

    expect(inChildOrder(tiles, widgets).map((tile) => [tile.key, tile.hidden])).toEqual([
      ['a', false],
      ['c', false],
      ['d', false],
      ['b', true],
    ]);
  });

  it('lets no widget move or resize, since that would rearrange the expanded layout', () => {
    const tiles = inChildOrder(resolveTiles(layout, widgets, grid), widgets);

    expect(tiles.every((tile) => !tile.movable && !tile.resizable)).toBe(true);
    expect(tiles.every((tile) => tile.removable)).toBe(true);
  });
});

describe('setTileHiddenInPlace', () => {
  it('hides a stored widget by its own entry and leaves every other entry as stored', () => {
    expect(setTileHiddenInPlace(layout, widgets, grid, 'c', true)).toEqual([
      { key: 'c', x: 0, y: 0, w: 6, h: 4, hidden: true },
      { key: 'a', x: 8, y: 9, w: 4, h: 8 },
    ]);
  });

  it('stores a widget the layout does not hold while it is hidden, and drops it when shown', () => {
    const hidden = setTileHiddenInPlace(layout, widgets, grid, 'b', true);

    expect(hidden.slice(0, 2)).toEqual(layout);
    expect(hidden[2]).toMatchObject({ key: 'b', hidden: true, auto: true });

    expect(setTileHiddenInPlace(hidden, widgets, grid, 'b', false)).toEqual(layout);
  });

  it('shows a stored widget at its own cell', () => {
    const hidden = setTileHiddenInPlace(layout, widgets, grid, 'a', true);

    expect(setTileHiddenInPlace(hidden, widgets, grid, 'a', false)).toEqual(layout);
  });

  it('keeps a widget that cannot be removed, and an unknown key, as they are', () => {
    const fixed = widgets.map((widget) =>
      widget.key === 'c' ? { ...widget, removable: false } : widget,
    );

    expect(setTileHiddenInPlace(layout, fixed, grid, 'c', true)).toBe(layout);
    expect(setTileHiddenInPlace(layout, widgets, grid, 'z', true)).toBe(layout);
  });

  it('drops an entry stored only while hidden even after the expanded layout changed', () => {
    const hidden = setTileHiddenInPlace(layout, widgets, grid, 'b', true);
    const moved = hidden.map((item) => (item.key === 'c' ? { ...item, y: 20 } : item));

    expect(setTileHiddenInPlace(moved, widgets, grid, 'b', false)).toEqual(
      moved.filter((item) => item.key !== 'b'),
    );
  });

  it('keeps the marker through the text a store keeps', () => {
    const hidden = setTileHiddenInPlace(layout, widgets, grid, 'b', true);

    expect(parseDashboardLayout(serializeDashboardLayout(hidden))).toEqual(hidden);
  });

  it('keeps the marker when the expanded class rewrites the layout around it', () => {
    const hidden = setTileHiddenInPlace(layout, widgets, grid, 'b', true);
    const materialized = materializeLayout(hidden, widgets, grid);

    expect(materialized.find((item) => item.key === 'b')).toMatchObject({ auto: true });
    expect(materialized.find((item) => item.key === 'd')).not.toHaveProperty('auto');
  });
});
