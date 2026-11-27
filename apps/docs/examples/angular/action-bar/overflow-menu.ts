import { Component, signal } from '@angular/core';
import {
  SlActionBar,
  SlActionBarAction,
  SlActionBarActions,
  SlActionBarOverflow,
  SlActionBarSeparator,
} from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';
import { SlMenuItem } from '@slotted/angular/menu';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-action-bar-overflow-menu',
  imports: [
    SlActionBar,
    SlActionBarAction,
    SlActionBarActions,
    SlActionBarOverflow,
    SlActionBarSeparator,
    SlButton,
    SlMenuItem,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="3">
      <div
        slActionBar
        aria-label="Invoice INV-20418 actions"
        variant="raised"
        (overflowChange)="hidden.set($event)"
      >
        <div slActionBarActions>
          <div slActionBarAction="always" [slActionBarActionCounterpart]="history">
            <button slButton variant="ghost">View history</button>
          </div>
          <div slActionBarAction [slActionBarActionCounterpart]="exportCsv">
            <button slButton variant="ghost">Export to CSV</button>
          </div>
          <div slActionBarAction [slActionBarActionCounterpart]="print">
            <button slButton variant="ghost">Print remittance</button>
          </div>
          <div slActionBarSeparator></div>
          <div slActionBarAction [slActionBarActionCounterpart]="voidInvoice">
            <button slButton tone="danger" variant="ghost">Void invoice</button>
          </div>
          <div slActionBarAction>
            <button slButton>Record payment</button>
          </div>
          <sl-action-bar-overflow [label]="label" />
        </div>
      </div>
      <p slText size="sm" tone="muted">Actions that gave way: {{ hidden() }}</p>
    </div>

    <ng-template #history><button slMenuItem>View history</button></ng-template>
    <ng-template #exportCsv><button slMenuItem>Export to CSV</button></ng-template>
    <ng-template #print><button slMenuItem>Print remittance</button></ng-template>
    <ng-template #voidInvoice><button slMenuItem>Void invoice</button></ng-template>
  `,
})
export class ActionBarOverflowMenuExample {
  protected readonly hidden = signal(0);

  protected readonly label = (count: number) => `More invoice actions (${count})`;
}
