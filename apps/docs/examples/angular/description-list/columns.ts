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
  selector: 'app-description-list-columns',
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
      @for (item of columns; track item.columns) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">{{ item.label }}</p>
          <div slDescriptionList [columns]="item.columns" termWidth="8rem">
            @for (pair of pairs; track pair.term) {
              <div slDescriptionListItem>
                <dt slDescriptionListTerm>{{ pair.term }}</dt>
                <dd slDescriptionListDescription>{{ pair.value }}</dd>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class DescriptionListColumnsExample {
  protected readonly columns = [
    { columns: 1, label: 'One column' },
    { columns: 2, label: 'Two columns' },
    { columns: 3, label: 'Three columns' },
  ] as const;

  protected readonly pairs = [
    { term: 'Warehouse', value: 'Rotterdam DC' },
    { term: 'Zone', value: 'Cold storage' },
    { term: 'Picker', value: 'Imani Okafor' },
    { term: 'Wave', value: '2026-03-W11' },
    { term: 'Dock', value: 'Dock 4' },
    { term: 'Priority', value: 'Standard' },
  ];
}
