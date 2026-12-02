import { Component } from '@angular/core';
import { SlBadge } from '@slotted/angular/badge';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';

@Component({
  selector: 'app-list-shared-columns',
  imports: [
    SlBadge,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemEnd,
    SlListItemLabel,
  ],
  template: `
    <ul slList aria-label="Receivables" columns="shared" variant="ruled">
      @for (account of accounts; track account.name) {
        <li slListItem endPlacement="beside">
          <div slListItemContent>
            <span slListItemBody>
              <span slListItemLabel>{{ account.name }}</span>
            </span>
            <span slListItemEnd>
              @if (account.status) {
                <span slBadge>{{ account.status }}</span>
              }
              <span>{{ account.amount }}</span>
            </span>
          </div>
        </li>
      }
    </ul>
  `,
})
export class ListSharedColumnsExample {
  readonly accounts: { name: string; status?: string; amount: string }[] = [
    { name: 'Northwind Traders', status: 'Overdue', amount: '$12,345.67' },
    { name: 'Alfreds Futterkiste', status: 'Paid', amount: '$812.40' },
    { name: 'Ernst Handel', amount: '$4,892.40' },
    { name: 'Island Trading', status: 'Financed', amount: '$3,729.13' },
  ];
}
