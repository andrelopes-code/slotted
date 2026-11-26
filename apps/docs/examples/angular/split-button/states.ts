import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlMenu, SlMenuItem } from '@slotted/angular/menu';
import {
  SlSplitButton,
  SlSplitButtonMenuTrigger,
  SlSplitButtonPrimary,
} from '@slotted/angular/split-button';

@Component({
  selector: 'app-split-button-states',
  imports: [
    SlInline,
    SlMenu,
    SlMenuItem,
    SlSplitButton,
    SlSplitButtonMenuTrigger,
    SlSplitButtonPrimary,
  ],
  template: `
    <div slInline wrap="wrap" [gap]="3">
      <div slSplitButton disabled>
        <button slSplitButtonPrimary>Approve payment</button>
        <button
          slSplitButtonMenuTrigger
          aria-label="More approval options"
          [slMenuTriggerFor]="approval"
        ></button>
        <sl-menu #approval>
          <button slMenuItem>Approve and notify</button>
        </sl-menu>
      </div>
      <div slSplitButton variant="outline">
        <button slSplitButtonPrimary disabled>Refund order</button>
        <button
          slSplitButtonMenuTrigger
          aria-label="More refund options"
          [slMenuTriggerFor]="refund"
        ></button>
        <sl-menu #refund>
          <button slMenuItem>Refund as store credit</button>
        </sl-menu>
      </div>
      <div slSplitButton variant="outline">
        <button slSplitButtonPrimary>Print label</button>
        <button
          slSplitButtonMenuTrigger
          aria-label="More label options"
          disabled
          [slMenuTriggerFor]="label"
        ></button>
        <sl-menu #label>
          <button slMenuItem>Print on A6</button>
        </sl-menu>
      </div>
    </div>
  `,
})
export class SplitButtonStates {}
