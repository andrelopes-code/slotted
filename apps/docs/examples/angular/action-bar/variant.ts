import { Component } from '@angular/core';
import { SlActionBar, SlActionBarAction, SlActionBarActions } from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';
import { SlCard, SlCardBody, SlCardFooter } from '@slotted/angular/card';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-action-bar-variant',
  imports: [
    SlActionBar,
    SlActionBarAction,
    SlActionBarActions,
    SlButton,
    SlCard,
    SlCardBody,
    SlCardFooter,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <div slCard>
        <div slCardBody>
          <p slText>Order SO-20418 ships on Friday.</p>
        </div>
        <div slCardFooter>
          <div slActionBar aria-label="Order SO-20418 actions in a card" variant="plain">
            <div slActionBarActions>
              <div slActionBarAction>
                <button slButton tone="secondary" variant="ghost">Cancel order</button>
              </div>
              <div slActionBarAction>
                <button slButton>Confirm shipment</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div slActionBar aria-label="Order SO-20418 actions on their own" variant="raised">
        <div slActionBarActions>
          <div slActionBarAction>
            <button slButton tone="secondary" variant="ghost">Cancel order</button>
          </div>
          <div slActionBarAction>
            <button slButton>Confirm shipment</button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ActionBarVariantExample {}
