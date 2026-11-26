import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlStack } from '@slotted/angular/stack';
import { SlToolbar, SlToolbarSeparator } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-disabled',
  imports: [SlButton, SlStack, SlToolbar, SlToolbarSeparator],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Closed period" variant="outline">
        <button slButton disabled variant="outline">Edit</button>
        <div slToolbarSeparator></div>
        <button slButton disabled tone="danger">Delete</button>
      </div>
      <div slToolbar aria-label="Invoice actions" variant="outline">
        <button slButton variant="outline">Send</button>
        <button slButton disabled focusableWhenDisabled variant="outline">Void</button>
        <button slButton variant="outline">Print</button>
      </div>
    </div>
  `,
})
export class ToolbarDisabled {}
