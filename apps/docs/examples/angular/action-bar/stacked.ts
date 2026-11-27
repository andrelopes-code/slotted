import { Component } from '@angular/core';
import {
  SlActionBar,
  SlActionBarAction,
  SlActionBarActions,
  SlActionBarOverflow,
} from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';
import { SlMenuItem } from '@slotted/angular/menu';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-action-bar-stacked',
  imports: [
    SlActionBar,
    SlActionBarAction,
    SlActionBarActions,
    SlActionBarOverflow,
    SlButton,
    SlMenuItem,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <div slActionBar aria-label="Order SO-20418 actions without a menu" variant="raised">
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton tone="secondary" variant="ghost">Discard all changes</button>
          </div>
          <div slActionBarAction>
            <button slButton variant="outline">Save as draft</button>
          </div>
          <div slActionBarAction>
            <button slButton>Submit for approval</button>
          </div>
        </div>
      </div>

      <div slActionBar aria-label="Order SO-20418 actions with a menu" variant="raised">
        <div slActionBarActions>
          <div slActionBarAction [slActionBarActionCounterpart]="discard">
            <button slButton tone="secondary" variant="ghost">Discard all changes</button>
          </div>
          <div slActionBarAction [slActionBarActionCounterpart]="draft">
            <button slButton variant="outline">Save as draft</button>
          </div>
          <div slActionBarAction>
            <button slButton>Submit for approval</button>
          </div>
          <sl-action-bar-overflow />
        </div>
      </div>
    </div>

    <ng-template #discard><button slMenuItem>Discard all changes</button></ng-template>
    <ng-template #draft><button slMenuItem>Save as draft</button></ng-template>
  `,
})
export class ActionBarStackedExample {}
