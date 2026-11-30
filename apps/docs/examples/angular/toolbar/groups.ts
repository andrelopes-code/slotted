import { Component } from '@angular/core';
import { SlButton, SlButtonStart, SlToggleButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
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
    SlButtonStart,
    SlGlyph,
    SlToggleButton,
    SlToolbar,
    SlToolbarGroup,
    SlToolbarSeparator,
    SlToolbarSpacer,
  ],
  template: `
    <div slToolbar aria-label="Order lines" variant="outline">
      <div slToolbarGroup aria-label="Status">
        <button slToggleButton defaultPressed>Open</button>
        <button slToggleButton>Backordered</button>
        <button slToggleButton>Shipped</button>
      </div>
      <div slToolbarSeparator></div>
      <button slButton>
        <span slButtonStart><svg slGlyph name="download"></svg></span>
        Export
      </button>
      <div slToolbarSpacer></div>
      <button slButton tone="danger">
        <span slButtonStart><svg slGlyph name="trash"></svg></span>
        Delete lines
      </button>
    </div>
  `,
})
export class ToolbarGroups {}
