import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import {
  provideStatusIndicatorDefaults,
  SlStatusIndicator,
} from '@slotted/angular/status-indicator';

@Component({
  selector: 'app-status-indicator-defaults',
  imports: [SlStack, SlStatusIndicator],
  providers: [provideStatusIndicatorDefaults({ live: 'polite', mark: 'icon', size: 'sm' })],
  template: `
    <div slStack [gap]="3">
      <span slStatusIndicator status="success">Warehouse scanners online</span>
      <span slStatusIndicator status="warning">Two dock doors unassigned</span>
      <span slStatusIndicator mark="dot" size="lg" status="danger">Cold room above 8 &deg;C</span>
    </div>
  `,
})
export class StatusIndicatorDefaults {}
