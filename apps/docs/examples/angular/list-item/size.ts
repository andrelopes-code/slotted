import { Component } from '@angular/core';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';

@Component({
  selector: 'app-list-item-size',
  imports: [
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
  ],
  template: `
    <ul slList aria-label="Docks" variant="ruled">
      @for (dock of docks; track dock.size) {
        <li slListItem [size]="dock.size">
          <div slListItemContent>
            <span slListItemBody>
              <span slListItemLabel>{{ dock.name }}</span>
              <span slListItemDescription>{{ dock.detail }}</span>
            </span>
            <span slListItemEnd>{{ dock.load }}</span>
          </div>
        </li>
      }
    </ul>
  `,
})
export class ListItemSizeExample {
  readonly docks = [
    { size: 'sm', name: 'Dock 1', detail: 'Refrigerated', load: '6 of 8 bays' },
    { size: 'md', name: 'Dock 2', detail: 'Ambient', load: '3 of 12 bays' },
    { size: 'lg', name: 'Dock 3', detail: 'Oversize freight', load: '2 of 4 bays' },
  ] as const;
}
