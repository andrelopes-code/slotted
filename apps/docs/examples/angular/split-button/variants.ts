import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlMenu, SlMenuItem } from '@slotted/angular/menu';
import {
  SlSplitButton,
  SlSplitButtonMenuTrigger,
  SlSplitButtonPrimary,
} from '@slotted/angular/split-button';

const ACTIONS = [
  { variant: 'solid', label: 'Send invoice', alternative: 'Save as draft' },
  { variant: 'outline', label: 'Export', alternative: 'Export as CSV' },
  { variant: 'ghost', label: 'Print', alternative: 'Print packing slip' },
] as const;

@Component({
  selector: 'app-split-button-variants',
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
      @for (action of actions; track action.variant) {
        <div slSplitButton [variant]="action.variant">
          <button slSplitButtonPrimary>{{ action.label }}</button>
          <button
            slSplitButtonMenuTrigger
            [attr.aria-label]="'More options for ' + action.label"
            [slMenuTriggerFor]="more"
          ></button>
          <sl-menu #more>
            <button slMenuItem>{{ action.alternative }}</button>
          </sl-menu>
        </div>
      }
    </div>
  `,
})
export class SplitButtonVariants {
  protected readonly actions = ACTIONS;
}
