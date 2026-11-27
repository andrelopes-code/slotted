import { Component } from '@angular/core';
import {
  SlActionBar,
  SlActionBarAction,
  SlActionBarActions,
  SlActionBarStatus,
} from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-action-bar-sizes',
  imports: [
    SlActionBar,
    SlActionBarAction,
    SlActionBarActions,
    SlActionBarStatus,
    SlButton,
    SlStack,
  ],
  template: `
    <div slStack [gap]="3">
      <div slActionBar aria-label="Small bar" size="sm" variant="raised">
        <div slActionBarStatus>Draft saved at 14:07</div>
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton tone="secondary" variant="ghost">Discard changes</button>
          </div>
          <div slActionBarAction>
            <button slButton>Save order</button>
          </div>
        </div>
      </div>

      <div slActionBar aria-label="Medium bar" size="md" variant="raised">
        <div slActionBarStatus>Draft saved at 14:07</div>
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton tone="secondary" variant="ghost">Discard changes</button>
          </div>
          <div slActionBarAction>
            <button slButton>Save order</button>
          </div>
        </div>
      </div>

      <div slActionBar aria-label="Large bar" size="lg" variant="raised">
        <div slActionBarStatus>Draft saved at 14:07</div>
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton size="sm" tone="secondary" variant="ghost">Discard changes</button>
          </div>
          <div slActionBarAction>
            <button slButton>Save order</button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ActionBarSizesExample {}
