import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlToolbar } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-basic',
  imports: [SlButton, SlToolbar],
  template: `
    <div slToolbar aria-label="Purchase order actions">
      <button slButton variant="ghost">Approve</button>
      <button slButton variant="ghost">Print</button>
      <button slButton variant="ghost">Export</button>
      <button slButton variant="ghost">Archive</button>
    </div>
  `,
})
export class ToolbarBasic {}
