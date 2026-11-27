import { Component } from '@angular/core';
import {
  SlActionBar,
  SlActionBarAction,
  SlActionBarActions,
  SlActionBarStatus,
} from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';

@Component({
  selector: 'app-action-bar-basic',
  imports: [SlActionBar, SlActionBarAction, SlActionBarActions, SlActionBarStatus, SlButton],
  template: `
    <div slActionBar aria-label="Purchase order PO-4521 actions" variant="raised">
      <div slActionBarStatus>Draft saved at 14:07</div>
      <div slActionBarActions>
        <div slActionBarAction>
          <button slButton tone="secondary" variant="ghost">Discard changes</button>
        </div>
        <div slActionBarAction>
          <button slButton>Submit for approval</button>
        </div>
      </div>
    </div>
  `,
})
export class ActionBarBasicExample {}
