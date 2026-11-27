import { Component } from '@angular/core';
import {
  SlActionBar,
  SlActionBarAction,
  SlActionBarActions,
  SlActionBarStatus,
} from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';
import { SlInlineMessage } from '@slotted/angular/inline-message';
import { SlStack } from '@slotted/angular/stack';
import { SlStatusIndicator } from '@slotted/angular/status-indicator';

@Component({
  selector: 'app-action-bar-status',
  imports: [
    SlActionBar,
    SlActionBarAction,
    SlActionBarActions,
    SlActionBarStatus,
    SlButton,
    SlInlineMessage,
    SlStack,
    SlStatusIndicator,
  ],
  template: `
    <div slStack [gap]="3">
      <div slActionBar aria-label="Order SO-20418 actions, no status" variant="raised">
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton tone="secondary" variant="ghost">Discard</button>
          </div>
          <div slActionBarAction>
            <button slButton>Save order</button>
          </div>
        </div>
      </div>

      <div slActionBar aria-label="Order SO-20418 actions, saved time" variant="raised">
        <div slActionBarStatus>Draft saved at 14:07</div>
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton tone="secondary" variant="ghost">Discard</button>
          </div>
          <div slActionBarAction>
            <button slButton>Save order</button>
          </div>
        </div>
      </div>

      <div slActionBar aria-label="Order SO-20418 actions, missing fields" variant="raised">
        <div slActionBarStatus>
          <span slStatusIndicator status="warning">3 required fields are empty</span>
        </div>
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton tone="secondary" variant="ghost">Discard</button>
          </div>
          <div slActionBarAction>
            <button slButton>Save order</button>
          </div>
        </div>
      </div>

      <div slActionBar aria-label="Order SO-20418 actions, credit limit" variant="raised">
        <div slActionBarStatus>
          <p slInlineMessage tone="danger">
            The order total of 18,400 USD is above the 15,000 USD credit limit of Harbor Outfitters.
          </p>
        </div>
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton tone="secondary" variant="ghost">Discard</button>
          </div>
          <div slActionBarAction>
            <button slButton>Save order</button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ActionBarStatusExample {}
