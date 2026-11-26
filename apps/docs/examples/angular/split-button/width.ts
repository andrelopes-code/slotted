import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlMenu, SlMenuItem } from '@slotted/angular/menu';
import {
  SlSplitButton,
  SlSplitButtonMenuTrigger,
  SlSplitButtonPrimary,
} from '@slotted/angular/split-button';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-split-button-width',
  imports: [
    SlInline,
    SlMenu,
    SlMenuItem,
    SlSplitButton,
    SlSplitButtonMenuTrigger,
    SlSplitButtonPrimary,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <div slInline>
        <div slSplitButton variant="outline">
          <button slSplitButtonPrimary>Save cart</button>
          <button
            slSplitButtonMenuTrigger
            aria-label="More cart options"
            [slMenuTriggerFor]="cart"
          ></button>
          <sl-menu #cart>
            <button slMenuItem>Save and share</button>
          </sl-menu>
        </div>
      </div>
      <div slSplitButton fullWidth>
        <button slSplitButtonPrimary>Place order</button>
        <button
          slSplitButtonMenuTrigger
          aria-label="More order options"
          [slMenuTriggerFor]="order"
        ></button>
        <sl-menu #order>
          <button slMenuItem>Schedule delivery</button>
          <button slMenuItem>Pay on invoice</button>
        </sl-menu>
      </div>
    </div>
  `,
})
export class SplitButtonWidth {}
