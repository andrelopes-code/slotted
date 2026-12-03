import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  provideMenuDefaults,
  SlMenu,
  SlMenuItem,
  SlMenuSeparator,
  SlMenuTrigger,
} from '@slotted/angular/menu';

@Component({
  selector: 'app-menu-phone-sheet',
  imports: [SlButton, SlMenu, SlMenuItem, SlMenuSeparator, SlMenuTrigger],
  providers: [provideMenuDefaults({ presentation: 'auto' })],
  template: `
    <button slButton tone="secondary" variant="outline" [slMenuTriggerFor]="order">
      Order SO-10482
    </button>
    <sl-menu #order>
      <button slMenuItem>View order</button>
      <button slMenuItem>Duplicate</button>
      <button slMenuItem>Print packing slip</button>
      <hr slMenuSeparator />
      <button slMenuItem tone="danger">Cancel order…</button>
    </sl-menu>
  `,
})
export class MenuPhoneSheet {}
