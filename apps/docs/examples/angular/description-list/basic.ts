import { Component } from '@angular/core';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';

@Component({
  selector: 'app-description-list-basic',
  imports: [
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
  ],
  template: `
    <div slDescriptionList>
      @for (pair of pairs; track pair.term) {
        <div slDescriptionListItem>
          <dt slDescriptionListTerm>{{ pair.term }}</dt>
          <dd slDescriptionListDescription>{{ pair.value }}</dd>
        </div>
      }
    </div>
  `,
})
export class DescriptionListBasicExample {
  protected readonly pairs = [
    { term: 'Order', value: 'SO-10482' },
    { term: 'Customer', value: 'Harbor Street Grocers' },
    { term: 'Carrier', value: 'Kestrel Freight' },
    { term: 'Ship date', value: '12 March 2026' },
    { term: 'Total', value: '€4,280.00' },
  ];
}
