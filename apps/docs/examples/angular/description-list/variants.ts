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
  selector: 'app-description-list-variants',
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
      @for (item of variants; track item.variant) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">{{ item.label }}</p>
          <div slDescriptionList [variant]="item.variant">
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
export class DescriptionListVariantsExample {
  protected readonly variants = [
    { variant: 'plain', label: 'Plain: no box, for inside a card' },
    { variant: 'ruled', label: 'Ruled: a rule under every pair' },
    { variant: 'framed', label: 'Framed: an outer frame and a tinted term cell' },
  ] as const;

  protected readonly pairs = [
    { term: 'Invoice', value: 'INV-2026-0318' },
    { term: 'Issued', value: '3 March 2026' },
    { term: 'Due', value: '2 April 2026' },
  ];
}
