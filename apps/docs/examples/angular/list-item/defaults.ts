import { Component } from '@angular/core';
import { SlList } from '@slotted/angular/list';
import {
  provideListItemDefaults,
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';

@Component({
  selector: 'app-list-item-defaults',
  imports: [
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
  ],
  providers: [provideListItemDefaults({ align: 'start' })],
  template: `
    <ul slList aria-label="Receiving notes" variant="ruled">
      <li slListItem>
        <div slListItemContent>
          <span slListItemBody>
            <span slListItemLabel>Damage report, PO-4471</span>
            <span slListItemDescription>{{ note }}</span>
          </span>
          <span slListItemEnd>14:10</span>
        </div>
      </li>
      <li slListItem>
        <div slListItemContent>
          <span slListItemBody>
            <span slListItemLabel>Damage report, PO-4475</span>
            <span slListItemDescription>{{ note }}</span>
          </span>
          <span slListItemEnd>15:45</span>
        </div>
      </li>
      <li slListItem align="center">
        <div slListItemContent>
          <span slListItemBody>
            <span slListItemLabel>Damage report, RT-0932</span>
            <span slListItemDescription>{{ note }}</span>
          </span>
          <span slListItemEnd>16:30</span>
        </div>
      </li>
    </ul>
  `,
})
export class ListItemDefaultsExample {
  readonly note = 'The carrier signed the damage report and a claim is open for two pallets.';
}
