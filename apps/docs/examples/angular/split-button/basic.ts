import { Component, signal } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlMenu, SlMenuItem } from '@slotted/angular/menu';
import {
  SlSplitButton,
  SlSplitButtonMenuTrigger,
  SlSplitButtonPrimary,
} from '@slotted/angular/split-button';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-split-button-basic',
  imports: [
    SlInline,
    SlMenu,
    SlMenuItem,
    SlSplitButton,
    SlSplitButtonMenuTrigger,
    SlSplitButtonPrimary,
    SlText,
  ],
  template: `
    <div slInline align="center" wrap="wrap" [gap]="3">
      <div slSplitButton>
        <button slSplitButtonPrimary (click)="last.set('Invoice 2041 sent to Harbor Foods.')">
          Send invoice
        </button>
        <button
          slSplitButtonMenuTrigger
          aria-label="More send options"
          [slMenuTriggerFor]="more"
        ></button>
        <sl-menu #more>
          <button slMenuItem (select)="last.set('Invoice 2041 sent and queued for printing.')">
            Send and print
          </button>
          <button slMenuItem (select)="last.set('Invoice 2041 scheduled for Monday 08:00.')">
            Schedule send
          </button>
          <button slMenuItem (select)="last.set('Invoice 2041 saved as a draft.')">
            Save as draft
          </button>
        </sl-menu>
      </div>
      <span slText size="sm" tone="muted">{{ last() }}</span>
    </div>
  `,
})
export class SplitButtonBasic {
  protected readonly last = signal('Invoice 2041 is a draft.');
}
