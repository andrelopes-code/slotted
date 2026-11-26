import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import {
  SlListbox,
  SlListboxIndicator,
  SlListboxLabel,
  SlListboxOption,
} from '@slotted/angular/listbox';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-listbox-behavior',
  imports: [
    SlInline,
    SlListbox,
    SlListboxIndicator,
    SlListboxLabel,
    SlListboxOption,
    SlStack,
    SlText,
  ],
  template: `
    <div slInline [gap]="4" align="start">
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">toggle</span>
        <div
          slListbox
          aria-label="Files, toggle"
          selectionMode="multiple"
          [defaultValue]="['inventory-q3.xlsx']"
        >
          @for (file of files; track file) {
            <div slListboxOption [value]="file">
              <span slListboxIndicator></span>
              <span slListboxLabel>{{ file }}</span>
            </div>
          }
        </div>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">replace</span>
        <div
          slListbox
          aria-label="Files, replace"
          selectionMode="multiple"
          selectionBehavior="replace"
          disallowEmptySelection
          [defaultValue]="['inventory-q3.xlsx']"
        >
          @for (file of files; track file) {
            <div slListboxOption [value]="file">
              <span slListboxLabel>{{ file }}</span>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class ListboxBehavior {
  protected readonly files = [
    'inventory-q3.xlsx',
    'reorder-points.csv',
    'supplier-terms.pdf',
    'carrier-rates.xlsx',
  ];
}
