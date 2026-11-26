import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlMenu, SlMenuItem } from '@slotted/angular/menu';
import {
  SlSplitButton,
  SlSplitButtonMenuTrigger,
  SlSplitButtonPrimary,
} from '@slotted/angular/split-button';
import type { ChangeRequest } from '@slotted/core/state';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-split-button-controlled',
  imports: [
    SlButton,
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
        <button slSplitButtonPrimary>Create purchase order</button>
        <button
          slSplitButtonMenuTrigger
          aria-label="More purchase order options"
          [slMenuTriggerFor]="more"
        ></button>
        <sl-menu #more [(open)]="open" (openChangeRequest)="record($event)">
          <button slMenuItem>Create from template</button>
          <button slMenuItem>Duplicate last order</button>
        </sl-menu>
      </div>
      <button slButton variant="ghost" (click)="open.set(true)">Open from code</button>
      <span slText size="sm" tone="muted">{{ last() }}</span>
    </div>
  `,
})
export class SplitButtonControlled {
  protected readonly open = signal(false);
  protected readonly last = signal('Closed');

  protected record(request: ChangeRequest<boolean>): void {
    this.last.set(`${request.value ? 'Opened' : 'Closed'} by ${request.reason}`);
  }
}
