import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCascader } from '@slotted/angular/cascader';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

interface Place {
  id: string;
  name: string;
  children?: readonly Place[];
}

const initial = ['eu-rtm-a', 'na-chi-b'];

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
  selector: 'app-cascader-form',
  imports: [SlButton, SlCascader, SlInline, SlStack, SlText],
  template: `
    <form (submit)="save($event)">
      <div slStack [gap]="4">
        <sl-cascader
          aria-label="Docks"
          name="dock"
          selectionMode="multiple"
          [value]="initial"
          [nodes]="places"
          [getKey]="getKey"
          [getLabel]="getLabel"
          [getChildren]="getChildren"
        />
        <div slInline>
          <button slButton type="submit">Save docks</button>
        </div>
        @if (submitted().length > 0) {
          <p slText size="sm" tone="muted">Submitted: {{ submitted().join(', ') }}</p>
        }
      </div>
    </form>
  `,
})
export class CascaderFormExample {
  readonly places = places;
  readonly getChildren = getChildren;
  readonly getKey = getKey;
  readonly getLabel = getLabel;
  readonly initial = initial;
  readonly submitted = signal<readonly string[]>([]);

  save(event: SubmitEvent) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    this.submitted.set(new FormData(form).getAll('dock').map(String));
  }
}
