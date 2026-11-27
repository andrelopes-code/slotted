import { Component } from '@angular/core';
import {
  SlActionBar,
  SlActionBarAction,
  SlActionBarActions,
  SlActionBarOverflow,
} from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';
import { SlMenuItem } from '@slotted/angular/menu';

@Component({
  selector: 'app-action-bar-priority',
  imports: [
    SlActionBar,
    SlActionBarAction,
    SlActionBarActions,
    SlActionBarOverflow,
    SlButton,
    SlMenuItem,
  ],
  template: `
    <div slActionBar aria-label="Purchase order PO-4521 actions" variant="raised">
      <div slActionBarActions>
        <div slActionBarAction="hide">
          <button slButton variant="ghost">Preview PDF</button>
        </div>
        <div slActionBarAction [slActionBarActionCounterpart]="duplicate">
          <button slButton variant="ghost">Duplicate order</button>
        </div>
        <div slActionBarAction="high" [slActionBarActionCounterpart]="sendBack">
          <button slButton variant="outline">Send back to buyer</button>
        </div>
        <div slActionBarAction>
          <button slButton>Approve</button>
        </div>
        <sl-action-bar-overflow />
      </div>
    </div>

    <ng-template #duplicate><button slMenuItem>Duplicate order</button></ng-template>
    <ng-template #sendBack><button slMenuItem>Send back to buyer</button></ng-template>
  `,
})
export class ActionBarPriorityExample {}
