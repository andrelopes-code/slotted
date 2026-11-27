import { Component } from '@angular/core';
import { SlGrid } from '@slotted/angular/grid';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';

@Component({
  selector: 'app-list-item-end-placement',
  imports: [
    SlGrid,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemEnd,
    SlListItemLabel,
  ],
  template: `
    <div slGrid [columns]="2" [gap]="3" minItemWidth="xs">
      <ul slList aria-label="Metadata under the title" variant="framed">
        <li slListItem endPlacement="auto">
          <div slListItemContent>
            <span slListItemBody>
              <span slListItemLabel>Invoice INV-3081</span>
            </span>
            <span slListItemEnd>$4,280.00</span>
          </div>
        </li>
      </ul>
      <ul slList aria-label="Metadata beside the title" variant="framed">
        <li slListItem endPlacement="beside">
          <div slListItemContent>
            <span slListItemBody>
              <span slListItemLabel>Invoice INV-3082</span>
            </span>
            <span slListItemEnd>$912.40</span>
          </div>
        </li>
      </ul>
    </div>
  `,
})
export class ListItemEndPlacementExample {}
