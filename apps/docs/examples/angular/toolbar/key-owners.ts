import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlToolbar, SlToolbarSpacer } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-key-owners',
  imports: [SlButton, SlTextField, SlTextFieldInput, SlToolbar, SlToolbarSpacer],
  template: `
    <div slToolbar aria-label="Order filters" variant="outline">
      <button slButton variant="outline">All</button>
      <button slButton variant="outline">Open</button>
      <div slToolbarSpacer></div>
      <div slTextField>
        <input
          slTextFieldInput
          aria-label="Search orders"
          placeholder="Search orders"
          type="search"
        />
      </div>
    </div>
  `,
})
export class ToolbarKeyOwners {}
