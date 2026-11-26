import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlMenu, SlMenuItem } from '@slotted/angular/menu';
import {
  SlSplitButton,
  SlSplitButtonMenuTrigger,
  SlSplitButtonPrimary,
} from '@slotted/angular/split-button';

const ACTIONS = [
  { tone: 'accent', label: 'Send invoice', alternative: 'Save as draft' },
  { tone: 'secondary', label: 'Export', alternative: 'Export as CSV' },
  { tone: 'neutral', label: 'Print', alternative: 'Print packing slip' },
  { tone: 'info', label: 'Share report', alternative: 'Copy link' },
  { tone: 'success', label: 'Approve', alternative: 'Approve and notify' },
  { tone: 'warning', label: 'Hold shipment', alternative: 'Hold until Monday' },
  { tone: 'danger', label: 'Void invoice', alternative: 'Archive instead' },
] as const;

@Component({
  selector: 'app-split-button-tones',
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
      @for (action of actions; track action.tone) {
        <div slSplitButton [tone]="action.tone">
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
export class SplitButtonTones {
  protected readonly actions = ACTIONS;
}
