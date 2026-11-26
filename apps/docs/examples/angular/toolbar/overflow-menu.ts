import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlMenuItem } from '@slotted/angular/menu';
import { SlStack } from '@slotted/angular/stack';
import {
  SlToolbar,
  SlToolbarItem,
  SlToolbarOverflow,
  SlToolbarSeparator,
} from '@slotted/angular/toolbar';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-toolbar-overflow-menu',
  imports: [
    SlButton,
    SlMenuItem,
    SlStack,
    SlText,
    SlToolbar,
    SlToolbarItem,
    SlToolbarOverflow,
    SlToolbarSeparator,
  ],
  template: `
    <div slStack [gap]="3">
      <div
        slToolbar
        aria-label="Purchase order PO-4521"
        overflow="menu"
        variant="outline"
        (overflowChange)="hidden.set($event)"
      >
        <div slToolbarItem>
          <button slButton tone="accent">Approve</button>
        </div>
        <div slToolbarSeparator></div>
        <div slToolbarItem [slToolbarItemCounterpart]="print">
          <button slButton variant="ghost">Print</button>
        </div>
        <div slToolbarItem [slToolbarItemCounterpart]="duplicate">
          <button slButton variant="ghost">Duplicate</button>
        </div>
        <div slToolbarItem [slToolbarItemCounterpart]="export">
          <button slButton variant="ghost">Export</button>
        </div>
        <div slToolbarItem [slToolbarItemCounterpart]="archive">
          <button slButton variant="ghost">Archive</button>
        </div>
        <sl-toolbar-overflow />
      </div>
      <p slText size="sm" tone="muted">Units in the menu: {{ hidden() }}</p>
    </div>

    <ng-template #print><button slMenuItem>Print</button></ng-template>
    <ng-template #duplicate><button slMenuItem>Duplicate</button></ng-template>
    <ng-template #export><button slMenuItem>Export</button></ng-template>
    <ng-template #archive><button slMenuItem>Archive</button></ng-template>
  `,
})
export class ToolbarOverflowMenu {
  protected readonly hidden = signal(0);
}
