import { Component } from '@angular/core';
import { SlCascader } from '@slotted/angular/cascader';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

interface Place {
  id: string;
  name: string;
  children?: readonly Place[];
}

const places: readonly Place[] = [
  {
    id: 'eu',
    name: 'Europe',
    children: [
      {
        id: 'eu-rtm',
        name: 'Rotterdam',
        children: [
          { id: 'eu-rtm-a', name: 'Dock A' },
          { id: 'eu-rtm-b', name: 'Dock B' },
          { id: 'eu-rtm-cold', name: 'Cold store' },
        ],
      },
      {
        id: 'eu-ham',
        name: 'Hamburg',
        children: [
          { id: 'eu-ham-1', name: 'Dock 1' },
          { id: 'eu-ham-2', name: 'Dock 2' },
        ],
      },
    ],
  },
  {
    id: 'na',
    name: 'North America',
    children: [
      {
        id: 'na-chi',
        name: 'Chicago',
        children: [
          { id: 'na-chi-a', name: 'Dock A' },
          { id: 'na-chi-b', name: 'Dock B' },
        ],
      },
      { id: 'na-dal', name: 'Dallas', children: [{ id: 'na-dal-a', name: 'Dock A' }] },
    ],
  },
  {
    id: 'ap',
    name: 'Asia Pacific',
    children: [
      {
        id: 'ap-sin',
        name: 'Singapore',
        children: [
          { id: 'ap-sin-1', name: 'Dock 1' },
          { id: 'ap-sin-2', name: 'Dock 2' },
          { id: 'ap-sin-bond', name: 'Bonded store' },
        ],
      },
    ],
  },
];

const getChildren = (place: Place) => place.children;
const getKey = (place: Place) => place.id;
const getLabel = (place: Place) => place.name;

@Component({
  selector: 'app-cascader-appearance',
  imports: [SlCascader, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Size</p>
        <sl-cascader
          aria-label="Dock, small"
          [value]="dock"
          size="sm"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
        <sl-cascader
          aria-label="Dock, medium"
          [value]="dock"
          size="md"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
        <sl-cascader
          aria-label="Dock, large"
          [value]="dock"
          size="lg"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Variant</p>
        <sl-cascader
          aria-label="Dock, outline"
          [value]="dock"
          variant="outline"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
        <sl-cascader
          aria-label="Dock, subtle"
          [value]="dock"
          variant="subtle"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
        <sl-cascader
          aria-label="Dock, plain"
          [value]="dock"
          variant="plain"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Width</p>
        <sl-cascader
          aria-label="Dock, fit to content"
          [value]="dock"
          [fullWidth]="false"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
      </div>
    </div>
  `,
})
export class CascaderAppearanceExample {
  readonly places = places;
  readonly getChildren = getChildren;
  readonly getKey = getKey;
  readonly getLabel = getLabel;
  readonly dock = 'eu-rtm-a';
}
