import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Cascader } from './cascader';

interface Region {
  readonly id: string;
  readonly name: string;
  readonly children?: readonly Region[];
}

const HUBS: readonly Region[] = [
  { id: 'par', name: 'Paris Nord' },
  { id: 'lyo', name: 'Lyon Saint-Exupéry' },
  { id: 'mrs', name: 'Marseille Fos' },
];

function regions(loaded: boolean): Region[] {
  return [
    { id: 'fr', name: 'France', ...(loaded ? { children: HUBS } : {}) },
    { id: 'es', name: 'Spain', children: [{ id: 'mad', name: 'Madrid' }] },
  ];
}

function Hubs({ loaded }: { readonly loaded: boolean }) {
  return (
    <Cascader<Region>
      aria-label="Hub"
      defaultOpen
      defaultPath={['fr']}
      getChildren={(region) => region.children}
      getKey={(region) => region.id}
      getLabel={(region) => region.name}
      hasChildren={(region) => region.id === 'fr' || (region.children?.length ?? 0) > 0}
      layout="columns"
      nodes={regions(loaded)}
      portal={false}
    />
  );
}

const column = () => [...document.querySelectorAll<HTMLElement>('[data-part="column"]')].at(-1)!;
const rows = () => [...column().querySelectorAll<HTMLElement>('[data-part="loader"]')];
const nodes = () => [...column().querySelectorAll<HTMLElement>('[role="treeitem"]')];
const boxes = (elements: readonly HTMLElement[]) =>
  elements.map((element) => {
    const box = element.getBoundingClientRect();
    return [Math.round(box.top), Math.round(box.height)];
  });

/** A level on its way drew three bars across the whole row, starting where no label starts. */
describe('a cascader waiting for a level', () => {
  it('draws the rows of the wait in the boxes its nodes take, each bar where a label starts', async () => {
    const view = render(<Hubs loaded={false} />);
    await vi.waitFor(() => expect(rows()).toHaveLength(3));
    await new Promise((resolve) => setTimeout(resolve, 300));
    const waiting = boxes(rows());
    const barStart = Math.round(
      rows()[0]!.querySelector('[data-ui="skeleton"]')!.getBoundingClientRect().left,
    );
    const widths = rows().map((row) =>
      Math.round(row.querySelector('[data-ui="skeleton"]')!.getBoundingClientRect().width),
    );

    expect(new Set(widths).size).toBe(3);
    expect(getComputedStyle(rows()[0]!).visibility).toBe('visible');

    view.rerender(<Hubs loaded />);
    await vi.waitFor(() => expect(nodes()).toHaveLength(3));

    expect(boxes(nodes())).toEqual(waiting);
    expect(
      Math.round(nodes()[0]!.querySelector('[data-part="label"]')!.getBoundingClientRect().left),
    ).toBe(barStart);
  });
});
