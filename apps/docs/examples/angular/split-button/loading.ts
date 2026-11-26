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
  selector: 'app-split-button-loading',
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
      <div slSplitButton [loading]="saving()">
        <button slSplitButtonPrimary (click)="save()">Save price list</button>
        <button
          slSplitButtonMenuTrigger
          aria-label="More save options"
          [slMenuTriggerFor]="more"
        ></button>
        <sl-menu #more>
          <button slMenuItem>Save as draft</button>
          <button slMenuItem>Save and publish</button>
        </sl-menu>
      </div>
      <span slText size="sm" tone="muted">
        {{ saving() ? 'Saving 1,240 prices.' : 'Press Save to start a 2.5 second save.' }}
      </span>
    </div>
  `,
})
export class SplitButtonLoading {
  protected readonly saving = signal(false);

  protected save(): void {
    this.saving.set(true);
    setTimeout(() => this.saving.set(false), 2500);
  }
}
