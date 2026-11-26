import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlButtonGroup, SlButtonGroupSeparator } from '@slotted/angular/button-group';

@Component({
  selector: 'app-button-group-runs',
  imports: [SlButton, SlButtonGroup, SlButtonGroupSeparator],
  template: `
    <div slButtonGroup aria-label="Purchase order">
      <div slButtonGroup aria-label="Edit" tone="secondary" variant="outline">
        <button slButton>Duplicate</button>
        <button slButton>Archive</button>
      </div>
      <div slButtonGroupSeparator decorative></div>
      <div slButtonGroup aria-label="Destructive" tone="danger" variant="outline">
        <button slButton>Cancel order</button>
      </div>
    </div>
  `,
})
export class ButtonGroupRuns {}
