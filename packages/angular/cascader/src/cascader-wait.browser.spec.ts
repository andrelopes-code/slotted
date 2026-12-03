import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';

import { SlCascader } from './cascader';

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

@Component({
  imports: [SlCascader],
  template: `
    <sl-cascader
      aria-label="Hub"
      layout="columns"
      [portal]="false"
      [open]="true"
      [path]="['fr']"
      [nodes]="nodes()"
      [getKey]="getKey"
      [getLabel]="getLabel"
      [getChildren]="getChildren"
      [hasChildren]="hasChildren"
    />
  `,
})
class Hubs {
  readonly nodes = signal(regions(false));
  readonly getKey = (region: Region) => region.id;
  readonly getLabel = (region: Region) => region.name;
  readonly getChildren = (region: Region) => region.children;
  readonly hasChildren = (region: Region) =>
    region.id === 'fr' || (region.children?.length ?? 0) > 0;
}

afterEach(() => {
  TestBed.resetTestingModule();
});

/** The twin of `cascader-wait.browser.test.tsx` in `@slotted/react`. */
describe('a cascader waiting for a level', () => {
  it('draws the rows of the wait in the boxes its nodes take, each bar where a label starts', async () => {
    const fixture = TestBed.createComponent(Hubs);
    fixture.detectChanges();
    await fixture.whenStable();
    await expect.poll(() => rows().length).toBe(3);
    await new Promise((resolve) => setTimeout(resolve, 300));
    const waiting = boxes(rows());
    const barStart = Math.round(
      rows()[0]!.querySelector('[data-ui="skeleton"]')!.getBoundingClientRect().left,
    );
    const widths = rows().map((row) =>
      Math.round(row.querySelector('[data-ui="skeleton"]')!.getBoundingClientRect().width),
    );

    expect(new Set(widths).size).toBe(3);

    fixture.componentInstance.nodes.set(regions(true));
    fixture.detectChanges();
    await expect.poll(() => nodes().length).toBe(3);

    expect(boxes(nodes())).toEqual(waiting);
    expect(
      Math.round(nodes()[0]!.querySelector('[data-part="label"]')!.getBoundingClientRect().left),
    ).toBe(barStart);
  });
});

const column = () => [...document.querySelectorAll<HTMLElement>('[data-part="column"]')].at(-1)!;
const rows = () => [...column().querySelectorAll<HTMLElement>('[data-part="loader"]')];
const nodes = () => [...column().querySelectorAll<HTMLElement>('[role="treeitem"]')];
const boxes = (elements: readonly HTMLElement[]) =>
  elements.map((element) => {
    const box = element.getBoundingClientRect();
    return [Math.round(box.top), Math.round(box.height)];
  });
