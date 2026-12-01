import { describe, expect, it } from 'vitest';

import { editStatusSentences, type DashboardEditContext } from './edit-status';

describe('editStatusSentences', () => {
  it.each([
    {
      name: 'a mouse on the expanded grid: drag, edges and keys',
      context: {},
      keys: ['editStatusMove', 'editStatusResize', 'editStatusKeys'],
    },
    {
      name: 'a finger on a phone: the handle, no edges and no keys',
      context: { coarse: true, fine: false, sizeClass: 'compact' },
      keys: ['editStatusMove', 'editStatusHandle'],
    },
    {
      name: 'a finger on a tablet: the handle and the edges, no keys',
      context: { coarse: true, fine: false, sizeClass: 'medium' },
      keys: ['editStatusMove', 'editStatusResize', 'editStatusHandle'],
    },
    {
      name: 'no pointer at all: the keys',
      context: { fine: false },
      keys: ['editStatusMove', 'editStatusResize', 'editStatusKeys'],
    },
    {
      name: 'a finger beside a trackpad: the handle and the keys',
      context: { coarse: true, fine: true },
      keys: ['editStatusMove', 'editStatusResize', 'editStatusHandle', 'editStatusKeys'],
    },
    {
      name: 'a mouse on the compact class: no edges',
      context: { sizeClass: 'compact' },
      keys: ['editStatusMove', 'editStatusKeys'],
    },
  ] as const)('$name', ({ context, keys }) => {
    expect(editStatusSentences(edit(context)).map((sentence) => sentence.key)).toEqual(keys);
  });

  it('picks a widget up by its card under a mouse and by its handle under a finger', () => {
    const by = (coarse: boolean) => editStatusSentences(edit({ coarse }))[0];

    expect(by(false)).toEqual({ key: 'editStatusMove', values: { by: 'card' } });
    expect(by(true)).toEqual({ key: 'editStatusMove', values: { by: 'handle' } });
  });

  it('names the keys of what the widgets can do', () => {
    const keys = (tiles: DashboardEditContext['tiles'], sizeClass = 'expanded' as const) =>
      editStatusSentences(edit({ sizeClass, tiles })).find(
        (sentence) => sentence.key === 'editStatusKeys',
      );

    expect(keys([tile({ resizable: false })])).toEqual({
      key: 'editStatusKeys',
      values: { actions: 'move' },
    });
    expect(keys([tile({ movable: false })])).toEqual({
      key: 'editStatusKeys',
      values: { actions: 'resize' },
    });
  });

  it('says nothing of moving or resizing when no widget can', () => {
    const fixed = [tile({ movable: false, resizable: false })];

    expect(editStatusSentences(edit({ tiles: fixed }))).toEqual([]);
    expect(editStatusSentences(edit({ coarse: true, tiles: fixed }))).toEqual([
      { key: 'editStatusHandle' },
    ]);
  });

  it('reads only the widgets on the grid', () => {
    const tiles = [tile({ resizable: false }), tile({ hidden: true, movable: false })];

    expect(editStatusSentences(edit({ tiles })).map((sentence) => sentence.key)).toEqual([
      'editStatusMove',
      'editStatusKeys',
    ]);
  });
});

function edit(context: Partial<DashboardEditContext>): DashboardEditContext {
  return {
    coarse: false,
    fine: true,
    sizeClass: 'expanded',
    tiles: [tile({})],
    ...context,
  };
}

function tile(abilities: Partial<DashboardEditContext['tiles'][number]>) {
  return { hidden: false, movable: true, removable: true, resizable: true, ...abilities };
}
