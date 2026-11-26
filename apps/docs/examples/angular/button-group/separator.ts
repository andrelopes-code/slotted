import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlButtonGroup, SlButtonGroupSeparator } from '@slotted/angular/button-group';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-button-group-separator',
  imports: [SlButton, SlButtonGroup, SlButtonGroupSeparator, SlInline, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slButtonGroup aria-label="Invoice" tone="secondary" variant="outline">
        <button slButton>Send</button>
        <button slButton>Duplicate</button>
        <div slButtonGroupSeparator></div>
        <button slButton>Void</button>
      </div>
      <div slButtonGroup aria-label="Layout" tone="secondary" variant="outline">
        <button slButton>List</button>
        <div slButtonGroupSeparator decorative></div>
        <button slButton>Board</button>
      </div>
      <div slInline>
        <div
          slButtonGroup
          aria-label="Shipment"
          orientation="vertical"
          tone="secondary"
          variant="outline"
        >
          <button slButton>Track</button>
          <div slButtonGroupSeparator></div>
          <button slButton>Cancel</button>
        </div>
      </div>
    </div>
  `,
})
export class ButtonGroupSeparatorExample {}
