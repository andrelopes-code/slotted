import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlStatusIndicator, SlStatusIndicatorDetail } from '@slotted/angular/status-indicator';

@Component({
  selector: 'app-status-indicator-content',
  imports: [SlStack, SlStatusIndicator, SlStatusIndicatorDetail],
  template: `
    <div slStack [gap]="4">
      <span slStatusIndicator mark="icon" status="warning">
        Waiting for approval from the finance review board
      </span>
      <span slStatusIndicator status="danger">sha256:9f2b7c1de4a80b35c7f9a1e6d2408baf5c31</span>
      <span slStatusIndicator mark="icon" status="info">
        Pallet 4821 rescheduled
        <span slStatusIndicatorDetail>
          Pickup window closed at 14:00, rebooked for Thursday 08:00 with Harbor Freight
        </span>
      </span>
    </div>
  `,
})
export class StatusIndicatorContent {}
