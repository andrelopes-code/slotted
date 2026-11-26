import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlToolbar, SlToolbarSeparator } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-orientation',
  imports: [SlButton, SlInline, SlToolbar, SlToolbarSeparator],
  template: `
    <div slInline align="start" [gap]="8">
      <div slToolbar aria-label="Shipment actions" variant="outline">
        <button slButton variant="ghost">Track</button>
        <button slButton variant="ghost">Reschedule</button>
        <div slToolbarSeparator></div>
        <button slButton variant="ghost">Cancel</button>
      </div>
      <div slToolbar aria-label="Warehouse zones" orientation="vertical" variant="outline">
        <button slButton variant="ghost">Receiving</button>
        <button slButton variant="ghost">Picking</button>
        <div slToolbarSeparator></div>
        <button slButton variant="ghost">Returns</button>
      </div>
    </div>
  `,
})
export class ToolbarOrientation {}
