import { Component } from '@angular/core';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-description-list-sizing',
  imports: [
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="6">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">termWidth 8rem, valueAlign end</p>
        <div slDescriptionList termWidth="8rem" valueAlign="end" variant="ruled">
          @for (pair of totals; track pair.term) {
            <div slDescriptionListItem>
              <dt slDescriptionListTerm>{{ pair.term }}</dt>
              <dd slDescriptionListDescription>{{ pair.value }}</dd>
            </div>
          }
        </div>
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">minColumnWidth sm, three columns</p>
        <div slDescriptionList [columns]="3" minColumnWidth="sm" termWidth="6rem">
          @for (pair of specs; track pair.term) {
            <div slDescriptionListItem>
              <dt slDescriptionListTerm>{{ pair.term }}</dt>
              <dd slDescriptionListDescription>{{ pair.value }}</dd>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class DescriptionListSizingExample {
  protected readonly totals = [
    { term: 'Subtotal', value: '€3,920.00' },
    { term: 'Freight', value: '€210.00' },
    { term: 'VAT (9%)', value: '€371.70' },
    { term: 'Total', value: '€4,501.70' },
  ];

  protected readonly specs = [
    { term: 'Weight', value: '412 kg' },
    { term: 'Volume', value: '2.4 m³' },
    { term: 'Pallets', value: '3' },
    { term: 'Temperature', value: '2 to 6 °C' },
    { term: 'Hazard class', value: 'None' },
    { term: 'Stackable', value: 'No' },
  ];
}
