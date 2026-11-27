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
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-list-item-truncate',
  imports: [
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlStack,
  ],
  template: `
    <div slStack [gap]="3">
      <ul slList aria-label="Wrapped" variant="framed">
        <li slListItem>
          <div slListItemContent>
            <span slListItemBody>
              <span slListItemLabel>{{ title }}</span>
              <span slListItemDescription>{{ tracking }}</span>
            </span>
            <span slListItemEnd>Nov 3</span>
          </div>
        </li>
      </ul>
      <ul slList aria-label="Truncated" variant="framed">
        <li slListItem truncate>
          <div slListItemContent>
            <span slListItemBody>
              <span slListItemLabel>{{ title }}</span>
              <span slListItemDescription>{{ tracking }}</span>
            </span>
            <span slListItemEnd>Nov 3</span>
          </div>
        </li>
      </ul>
    </div>
  `,
})
export class ListItemTruncateExample {
  readonly title = 'Freight reconciliation for the Reno, Columbus and Savannah warehouses';

  readonly tracking = 'Tracking 1Z999AA10123456784-RENO-DOCK3-PALLET-0042';
}
