import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlStack } from '@slotted/angular/stack';
import { SlToolbar } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-variant',
  imports: [SlButton, SlStack, SlToolbar],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Shipment actions, plain" variant="plain">
        <button slButton variant="ghost">Track</button>
        <button slButton variant="ghost">Reschedule</button>
      </div>
      <div slToolbar aria-label="Shipment actions, framed" variant="outline">
        <button slButton variant="ghost">Print label</button>
        <button slButton variant="ghost">Mark delivered</button>
      </div>
    </div>
  `,
})
export class ToolbarVariant {}
