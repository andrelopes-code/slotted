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
  selector: 'app-description-list-layout',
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
      @for (item of layouts; track item.layout) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">{{ item.label }}</p>
          <div slDescriptionList [layout]="item.layout">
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
export class DescriptionListLayoutExample {
  protected readonly layouts = [
    { layout: 'row', label: 'Row: the value beside its term' },
    { layout: 'stack', label: 'Stack: the value under its term' },
  ] as const;

  protected readonly pairs = [
    { term: 'Supplier', value: 'Meridian Packaging' },
    { term: 'Lead time', value: '6 days' },
    { term: 'Payment terms', value: 'Net 30' },
  ];
}
