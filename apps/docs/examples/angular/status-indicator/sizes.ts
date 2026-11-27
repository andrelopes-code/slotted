import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlStatusIndicator } from '@slotted/angular/status-indicator';

@Component({
  selector: 'app-status-indicator-sizes',
  imports: [SlInline, SlStatusIndicator],
  template: `
    <div slInline [gap]="6" align="center">
      <span slStatusIndicator size="sm" status="success">Inventory synced</span>
      <span slStatusIndicator size="md" status="success">Inventory synced</span>
      <span slStatusIndicator size="lg" status="success">Inventory synced</span>
    </div>
  `,
})
export class StatusIndicatorSizes {}
