import { Component } from '@angular/core';
import { SlCascader } from '@slotted/angular/cascader';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

interface Place {
  id: string;
  name: string;
  children?: readonly Place[];
}

const isColdStore = (place: Place) => place.id === 'eu-rtm-cold';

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
  selector: 'app-cascader-states',
  imports: [SlCascader, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Disabled</p>
        <sl-cascader
          aria-label="Dock, disabled"
          [value]="dock"
          [disabled]="true"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Read only</p>
        <sl-cascader
          aria-label="Dock, read only"
          [value]="dock"
          [readOnly]="true"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Required</p>
        <sl-cascader
          aria-label="Dock, required"
          [required]="true"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Invalid</p>
        <sl-cascader
          aria-label="Dock, invalid"
          [invalid]="true"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Disabled node</p>
        <sl-cascader
          aria-label="Dock, cold store unavailable"
          [isNodeDisabled]="isColdStore"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
      </div>
    </div>
  `,
})
export class CascaderStatesExample {
  readonly places = places;
  readonly getChildren = getChildren;
  readonly getKey = getKey;
  readonly getLabel = getLabel;
  readonly isColdStore = isColdStore;
  readonly dock = 'eu-rtm-a';
}
