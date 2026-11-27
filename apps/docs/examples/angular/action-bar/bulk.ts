import { Component, signal } from '@angular/core';
import {
  SlActionBar,
  SlActionBarAction,
  SlActionBarActions,
  SlActionBarSeparator,
  SlActionBarStatus,
} from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-action-bar-bulk',
  imports: [
    SlActionBar,
    SlActionBarAction,
    SlActionBarActions,
    SlActionBarSeparator,
    SlActionBarStatus,
    SlButton,
    SlInline,
    SlStack,
  ],
  template: `
    <div slStack [gap]="3">
      <div slInline>
        <button slButton variant="outline" (click)="selected.set(!selected())">
          {{ selected() ? 'Clear selection' : 'Select 12 invoices' }}
        </button>
      </div>
      <div
        slActionBar
        aria-label="Selected invoices actions"
        variant="raised"
        [present]="selected()"
      >
        <div slActionBarStatus>12 invoices selected</div>
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton variant="ghost">Export to CSV</button>
          </div>
          <div slActionBarSeparator></div>
          <div slActionBarAction>
            <button slButton tone="danger">Void invoices</button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ActionBarBulkExample {
  protected readonly selected = signal(true);
}
