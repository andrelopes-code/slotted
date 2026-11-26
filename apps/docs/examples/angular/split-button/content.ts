import { Component } from '@angular/core';
import { SlButtonStart } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlMenu, SlMenuItem } from '@slotted/angular/menu';
import {
  SlSplitButton,
  SlSplitButtonMenuTrigger,
  SlSplitButtonPrimary,
} from '@slotted/angular/split-button';

@Component({
  selector: 'app-split-button-content',
  imports: [
    SlButtonStart,
    SlGlyph,
    SlMenu,
    SlMenuItem,
    SlSplitButton,
    SlSplitButtonMenuTrigger,
    SlSplitButtonPrimary,
  ],
  template: `
    <div slSplitButton tone="secondary">
      <button slSplitButtonPrimary>
        <span slButtonStart><svg slGlyph name="download"></svg></span>
        Export report
      </button>
      <button
        slSplitButtonMenuTrigger
        aria-label="More export formats"
        [slMenuTriggerFor]="more"
      ></button>
      <sl-menu #more>
        <button slMenuItem>Export as CSV</button>
        <button slMenuItem>Export as PDF</button>
      </sl-menu>
    </div>
  `,
})
export class SplitButtonContent {}
