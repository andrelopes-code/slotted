import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlStatusIndicator } from '@slotted/angular/status-indicator';

@Component({
  selector: 'app-status-indicator-link',
  imports: [SlStack, SlStatusIndicator],
  template: `
    <div slStack [gap]="3">
      <a slStatusIndicator href="#order-20418" status="danger">Order SO-20418 payment declined</a>
      <a slStatusIndicator href="#shipment-77312" status="info">Shipment 77312 in transit</a>
    </div>
  `,
})
export class StatusIndicatorLink {}
