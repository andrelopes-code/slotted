import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
  SlListItemStart,
} from '@slotted/angular/list-item';

@Component({
  selector: 'app-list-item-basic',
  imports: [
    SlGlyph,
    SlIcon,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlListItemStart,
  ],
  template: `
    <ul slList aria-label="Inbound shipments" variant="ruled">
      @for (shipment of shipments; track shipment.id) {
        <li slListItem>
          <div slListItemContent>
            <span slListItemStart>
              <span slIcon><svg slGlyph [name]="shipment.glyph"></svg></span>
            </span>
            <span slListItemBody>
              <span slListItemLabel>{{ shipment.name }}</span>
              <span slListItemDescription>{{ shipment.detail }}</span>
            </span>
            <span slListItemEnd>{{ shipment.eta }}</span>
          </div>
        </li>
      }
    </ul>
  `,
})
export class ListItemBasicExample {
  readonly shipments = [
    {
      id: 'PO-4471',
      name: 'PO-4471 from Atlas Freight',
      detail: '12 pallets, dock 3',
      eta: '14:10',
      glyph: 'inbox',
    },
    {
      id: 'PO-4475',
      name: 'PO-4475 from Contoso Foods',
      detail: '8 pallets, dock 1',
      eta: '15:45',
      glyph: 'file-text',
    },
    {
      id: 'RT-0932',
      name: 'RT-0932 from Ember Goods',
      detail: '3 cartons, returns bay',
      eta: '16:30',
      glyph: 'rotate-ccw',
    },
  ] as const;
}
