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
  selector: 'app-listbox-layout',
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
    <div slStack [gap]="5">
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">columns</span>
        <div
          slListbox
          aria-label="Box size"
          [columns]="3"
          selectionMode="multiple"
          [defaultValue]="['M']"
        >
          @for (box of boxes; track box) {
            <div slListboxOption [value]="box">
              <span slListboxIndicator></span>
              <span slListboxLabel>{{ box }}</span>
            </div>
          }
        </div>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">orientation</span>
        <div slInline>
          <div
            slListbox
            aria-label="Order status"
            orientation="horizontal"
            indicator="none"
            defaultValue="All"
          >
            @for (status of statuses; track status) {
              <div slListboxOption [value]="status">
                <span slListboxLabel>{{ status }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ListboxLayout {
  protected readonly boxes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  protected readonly statuses = ['All', 'Packed', 'Shipped', 'Delivered'];
}
