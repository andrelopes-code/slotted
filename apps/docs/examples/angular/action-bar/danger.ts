import { Component } from '@angular/core';
import {
  SlActionBar,
  SlActionBarAction,
  SlActionBarActions,
  SlActionBarSeparator,
} from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-action-bar-danger',
  imports: [
    SlActionBar,
    SlActionBarAction,
    SlActionBarActions,
    SlActionBarSeparator,
    SlButton,
    SlStack,
  ],
  template: `
    <div slStack [gap]="3">
      <div slActionBar aria-label="Invoice INV-20418 actions" variant="raised">
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton tone="danger" variant="ghost">Void invoice</button>
          </div>
          <div slActionBarSeparator></div>
          <div slActionBarAction>
            <button slButton tone="secondary" variant="ghost">Discard changes</button>
          </div>
          <div slActionBarAction>
            <button slButton>Save invoice</button>
          </div>
        </div>
      </div>

      <div slActionBar aria-label="Confirm voiding of invoice INV-20418" variant="raised">
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton tone="secondary" variant="ghost">Keep invoice</button>
          </div>
          <div slActionBarSeparator></div>
          <div slActionBarAction>
            <button slButton tone="danger">Void invoice</button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ActionBarDangerExample {}
