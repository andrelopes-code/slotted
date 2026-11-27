import { Component } from '@angular/core';
import {
  provideActionBarDefaults,
  SlActionBar,
  SlActionBarAction,
  SlActionBarActions,
  SlActionBarStatus,
} from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-action-bar-defaults',
  imports: [
    SlActionBar,
    SlActionBarAction,
    SlActionBarActions,
    SlActionBarStatus,
    SlButton,
    SlStack,
  ],
  providers: [provideActionBarDefaults({ align: 'start', size: 'sm', variant: 'raised' })],
  template: `
    <div slStack [gap]="3">
      <div slActionBar aria-label="Bar with the defaults">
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

      <div slActionBar aria-label="Bar with its own align and size" align="end" size="lg">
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
    </div>
  `,
})
export class ActionBarDefaultsExample {}
