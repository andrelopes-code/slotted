import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlMenu, SlMenuItem } from '@slotted/angular/menu';
import {
  provideSplitButtonDefaults,
  SlSplitButton,
  SlSplitButtonMenuTrigger,
  SlSplitButtonPrimary,
} from '@slotted/angular/split-button';

@Component({
  selector: 'app-split-button-defaults',
  imports: [
    SlInline,
    SlMenu,
    SlMenuItem,
    SlSplitButton,
    SlSplitButtonMenuTrigger,
    SlSplitButtonPrimary,
  ],
  providers: [provideSplitButtonDefaults({ size: 'sm', variant: 'outline' })],
  template: `
    <div slInline wrap="wrap" [gap]="3">
      <div slSplitButton>
        <button slSplitButtonPrimary>Export orders</button>
        <button
          slSplitButtonMenuTrigger
          aria-label="More export options"
          [slMenuTriggerFor]="exports"
        ></button>
        <sl-menu #exports>
          <button slMenuItem>Export as CSV</button>
        </sl-menu>
      </div>
      <div slSplitButton tone="success" variant="solid">
        <button slSplitButtonPrimary>Approve order</button>
        <button
          slSplitButtonMenuTrigger
          aria-label="More approval options"
          [slMenuTriggerFor]="approval"
        ></button>
        <sl-menu #approval>
          <button slMenuItem>Approve and notify</button>
        </sl-menu>
      </div>
    </div>
  `,
})
export class SplitButtonDefaults {}
