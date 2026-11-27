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
  selector: 'app-list-item-align',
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
    <ul slList aria-label="Receiving notes" variant="ruled">
      <li slListItem align="center">
        <div slListItemContent>
          <span slListItemStart>
            <span slIcon><svg slGlyph name="file-text"></svg></span>
          </span>
          <span slListItemBody>
            <span slListItemLabel>Damage report, PO-4471</span>
            <span slListItemDescription>{{ note }}</span>
          </span>
          <span slListItemEnd>14:10</span>
        </div>
      </li>
      <li slListItem align="start">
        <div slListItemContent>
          <span slListItemStart>
            <span slIcon><svg slGlyph name="file-text"></svg></span>
          </span>
          <span slListItemBody>
            <span slListItemLabel>Damage report, PO-4475</span>
            <span slListItemDescription>{{ note }}</span>
          </span>
          <span slListItemEnd>15:45</span>
        </div>
      </li>
    </ul>
  `,
})
export class ListItemAlignExample {
  readonly note =
    'Two pallets arrived with crushed corners. The carrier signed the damage report and a claim is open.';
}
