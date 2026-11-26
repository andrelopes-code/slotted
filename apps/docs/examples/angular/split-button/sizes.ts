import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlMenu, SlMenuItem } from '@slotted/angular/menu';
import {
  SlSplitButton,
  SlSplitButtonMenuTrigger,
  SlSplitButtonPrimary,
} from '@slotted/angular/split-button';

const SIZES = ['sm', 'md', 'lg'] as const;

@Component({
  selector: 'app-split-button-sizes',
  imports: [
    SlInline,
    SlMenu,
    SlMenuItem,
    SlSplitButton,
    SlSplitButtonMenuTrigger,
    SlSplitButtonPrimary,
  ],
  template: `
    <div slInline align="center" wrap="wrap" [gap]="3">
      @for (size of sizes; track size) {
        <div slSplitButton [size]="size">
          <button slSplitButtonPrimary>Create shipment</button>
          <button
            slSplitButtonMenuTrigger
            [attr.aria-label]="'More shipment options, ' + size"
            [slMenuTriggerFor]="more"
          ></button>
          <sl-menu #more>
            <button slMenuItem>Create return label</button>
            <button slMenuItem>Create pickup request</button>
          </sl-menu>
        </div>
      }
    </div>
  `,
})
export class SplitButtonSizes {
  protected readonly sizes = SIZES;
}
