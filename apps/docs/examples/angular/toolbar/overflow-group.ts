import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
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
        <button slButton tone="accent">Generate</button>
      </div>
      <div slToolbarSeparator></div>
      <div slToolbarGroup aria-label="Period" [slToolbarGroupCounterpart]="period">
        <button slButton variant="ghost">Day</button>
        <button slButton variant="ghost">Week</button>
        <button slButton variant="ghost">Month</button>
        <button slButton variant="ghost">Quarter</button>
      </div>
      <sl-toolbar-overflow [label]="label" />
    </div>

    <ng-template #period>
      <button slMenuItem>Day</button>
      <button slMenuItem>Week</button>
      <button slMenuItem>Month</button>
      <button slMenuItem>Quarter</button>
    </ng-template>
  `,
})
export class ToolbarOverflowGroup {
  protected readonly label = (hidden: number) => `Show ${hidden} hidden actions`;
}
