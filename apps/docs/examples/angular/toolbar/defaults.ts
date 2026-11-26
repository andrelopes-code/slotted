import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlStack } from '@slotted/angular/stack';
import { provideToolbarDefaults, SlToolbar } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-defaults',
  imports: [SlButton, SlStack, SlToolbar],
  providers: [provideToolbarDefaults({ size: 'sm', variant: 'outline' })],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Inventory actions">
        <button slButton size="sm" variant="ghost">Count</button>
        <button slButton size="sm" variant="ghost">Adjust</button>
      </div>
      <div slToolbar aria-label="Inventory actions, frameless" size="lg" variant="plain">
        <button slButton size="lg" variant="ghost">Transfer</button>
        <button slButton size="lg" variant="ghost">Receive</button>
      </div>
    </div>
  `,
})
export class ToolbarDefaults {}
