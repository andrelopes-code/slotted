import { Component } from '@angular/core';
import { SlButton, SlButtonStart } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlMenuItem } from '@slotted/angular/menu';
import {
  SlToolbar,
  SlToolbarGroup,
  SlToolbarItem,
  SlToolbarOverflow,
  SlToolbarSeparator,
} from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-overflow-group',
  imports: [
    SlButton,
    SlButtonStart,
    SlGlyph,
    SlMenuItem,
    SlToolbar,
    SlToolbarGroup,
    SlToolbarItem,
    SlToolbarOverflow,
    SlToolbarSeparator,
  ],
  template: `
    <div slToolbar aria-label="Sales report" overflow="menu" variant="outline">
      <div slToolbarItem>
        <button slButton tone="accent" variant="solid">
          <span slButtonStart><svg slGlyph name="trending-up"></svg></span>
          Generate
        </button>
      </div>
      <div slToolbarSeparator></div>
      <div slToolbarGroup aria-label="Period" [slToolbarGroupCounterpart]="period">
        <button slButton>Week</button>
        <button slButton>Month</button>
      </div>
      <div slToolbarSeparator></div>
      <div slToolbarGroup aria-label="Export" [slToolbarGroupCounterpart]="exports">
        <button slButton>
          <span slButtonStart><svg slGlyph name="file-spreadsheet"></svg></span>
          Excel
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="file-text"></svg></span>
          PDF
        </button>
      </div>
      <sl-toolbar-overflow [label]="label" />
    </div>

    <ng-template #period>
      <button slMenuItem>Week</button>
      <button slMenuItem>Month</button>
    </ng-template>
    <ng-template #exports>
      <button slMenuItem>Export to Excel</button>
      <button slMenuItem>Export to PDF</button>
    </ng-template>
  `,
})
export class ToolbarOverflowGroup {
  protected readonly label = (hidden: number) => `Show ${hidden} hidden actions`;
}
