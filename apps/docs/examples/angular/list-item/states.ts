import { Component, signal } from '@angular/core';
import { SlCheckbox } from '@slotted/angular/checkbox';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemLabel,
  SlListItemSelect,
} from '@slotted/angular/list-item';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';

@Component({
  selector: 'app-list-item-states',
  imports: [
    SlCheckbox,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemLabel,
    SlListItemSelect,
    SlVisuallyHidden,
  ],
  template: `
    <ul slList aria-label="Warehouse stages" variant="ruled">
      @for (stage of stages; track stage.id) {
        <li
          slListItem
          [current]="stage.id === here() ? 'page' : false"
          [selected]="picked().includes(stage.id)"
        >
          <div slListItemSelect>
            <span
              slCheckbox
              [checked]="picked().includes(stage.id)"
              (checkedChange)="pick(stage.id, $event.value)"
            >
              <span slVisuallyHidden>Select {{ stage.name }}</span>
            </span>
          </div>
          <a slListItemContent [href]="'#' + stage.id" (click)="visit($event, stage.id)">
            <span slListItemBody>
              <span slListItemLabel>{{ stage.name }}</span>
              <span slListItemDescription>{{ stage.detail }}</span>
            </span>
          </a>
        </li>
      }
    </ul>
  `,
})
export class ListItemStatesExample {
  readonly stages = [
    { id: 'receiving', name: 'Receiving', detail: '14 inbound pallets' },
    { id: 'putaway', name: 'Putaway', detail: '9 pallets to shelve' },
    { id: 'picking', name: 'Picking', detail: '312 orders to ship today' },
    { id: 'packing', name: 'Packing', detail: '74 parcels waiting' },
  ];

  readonly here = signal('picking');

  readonly picked = signal<string[]>(['putaway', 'picking']);

  visit(event: MouseEvent, id: string) {
    event.preventDefault();
    this.here.set(id);
  }

  pick(id: string, checked: boolean) {
    this.picked.update((current) =>
      checked ? [...current, id] : current.filter((entry) => entry !== id),
    );
  }
}
