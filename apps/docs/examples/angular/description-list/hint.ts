import { Component } from '@angular/core';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListHint,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';

@Component({
  selector: 'app-description-list-hint',
  imports: [
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListHint,
    SlDescriptionListItem,
    SlDescriptionListTerm,
  ],
  template: `
    <div slDescriptionList variant="ruled">
      @for (row of rows; track row.term) {
        <div slDescriptionListItem>
          <dt slDescriptionListTerm>
            {{ row.term }}
            <span slDescriptionListHint>{{ row.hint }}</span>
          </dt>
          <dd slDescriptionListDescription>{{ row.value }}</dd>
        </div>
      }
    </div>
  `,
})
export class DescriptionListHintExample {
  protected readonly rows = [
    {
      term: 'Reorder point',
      hint: 'The stock level that triggers a purchase order.',
      value: '120 units',
    },
    {
      term: 'Safety stock',
      hint: 'Units held back to absorb a spike in demand.',
      value: '40 units',
    },
    {
      term: 'Lead time',
      hint: 'Days between the purchase order and the delivery.',
      value: '6 days',
    },
  ];
}
