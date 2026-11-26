import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlStack } from '@slotted/angular/stack';
import { SlToolbar } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-sizes',
  imports: [SlButton, SlStack, SlToolbar],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Stock actions, sm" size="sm" variant="outline">
        <button slButton size="sm" variant="ghost">Count</button>
        <button slButton size="sm" variant="ghost">Adjust</button>
      </div>
      <div slToolbar aria-label="Stock actions, md" size="md" variant="outline">
        <button slButton variant="ghost">Transfer</button>
        <button slButton variant="ghost">Receive</button>
      </div>
      <div slToolbar aria-label="Stock actions, lg" size="lg" variant="outline">
        <button slButton size="lg" variant="ghost">Reorder</button>
        <button slButton size="lg" variant="ghost">Write off</button>
      </div>
    </div>
  `,
})
export class ToolbarSizes {}
