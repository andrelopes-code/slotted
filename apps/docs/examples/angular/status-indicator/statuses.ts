import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlStatusIndicator } from '@slotted/angular/status-indicator';

@Component({
  selector: 'app-status-indicator-statuses',
  imports: [SlStack, SlStatusIndicator],
  template: `
    <div slStack [gap]="3">
      <span slStatusIndicator status="neutral">Draft purchase order</span>
      <span slStatusIndicator status="info">Shipment in transit</span>
      <span slStatusIndicator status="success">Invoice paid</span>
      <span slStatusIndicator status="warning">Delayed at customs</span>
      <span slStatusIndicator status="danger">Delivery failed</span>
      <span slStatusIndicator status="unknown">Carrier not reporting</span>
    </div>
  `,
})
export class StatusIndicatorStatuses {}
