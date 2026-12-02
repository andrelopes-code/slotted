import { Component } from '@angular/core';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemEnd,
  SlListItemLabel,
  SlListItemMeta,
} from '@slotted/angular/list-item';
import type { ListItemTone } from '@slotted/angular/list-item';

@Component({
  selector: 'app-list-item-meta',
  imports: [
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemEnd,
    SlListItemLabel,
    SlListItemMeta,
  ],
  template: `
    <ul slList aria-label="Statements" variant="ruled">
      @for (statement of statements; track statement.month) {
        <li slListItem endPlacement="beside" [tone]="statement.tone">
          <div slListItemContent>
            <span slListItemBody>
              <span slListItemLabel>{{ statement.month }}</span>
            </span>
            <span slListItemEnd>{{ statement.amount }}</span>
            <span slListItemMeta>{{ statement.status }}</span>
          </div>
        </li>
      }
    </ul>
  `,
})
export class ListItemMetaExample {
  readonly statements: { month: string; amount: string; status: string; tone: ListItemTone }[] = [
    {
      month: 'October 2026',
      amount: '$312.40',
      status: 'Partly paid · $312.40 left',
      tone: 'warning',
    },
    {
      month: 'September 2026',
      amount: '$3,729.13',
      status: 'The bank reports $88.56 more',
      tone: 'danger',
    },
    { month: 'August 2026', amount: '$1,813.64', status: 'Paid on 08/28', tone: 'secondary' },
  ];
}
