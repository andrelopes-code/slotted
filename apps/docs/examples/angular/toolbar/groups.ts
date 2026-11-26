import { Component } from '@angular/core';
import { SlButton, SlToggleButton } from '@slotted/angular/button';
import {
  SlToolbar,
  SlToolbarGroup,
  SlToolbarSeparator,
  SlToolbarSpacer,
} from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-groups',
  imports: [
    SlButton,
    SlToggleButton,
    SlToolbar,
    SlToolbarGroup,
    SlToolbarSeparator,
    SlToolbarSpacer,
  ],
  template: `
    <div slToolbar aria-label="Order lines" variant="outline">
      <div slToolbarGroup aria-label="Filters">
        <button slToggleButton defaultPressed variant="outline">Open</button>
        <button slToggleButton variant="outline">Backordered</button>
      </div>
      <div slToolbarSeparator></div>
      <button slButton variant="ghost">Export</button>
      <div slToolbarSpacer></div>
      <button slButton tone="danger">Delete lines</button>
    </div>
  `,
})
export class ToolbarGroups {}
