import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlStatusIndicator, SlStatusIndicatorDetail } from '@slotted/angular/status-indicator';

@Component({
  selector: 'app-status-indicator-detail',
  imports: [SlStack, SlStatusIndicator, SlStatusIndicatorDetail],
  template: `
    <div slStack [gap]="4">
      <span slStatusIndicator pulse status="info">
        Importing orders
        <span slStatusIndicatorDetail>62% · 1,240 of 2,000 rows</span>
      </span>
      <span slStatusIndicator status="success">
        Nightly backup
        <span slStatusIndicatorDetail>Completed at 02:14</span>
      </span>
      <span slStatusIndicator status="danger">
        Carrier feed
        <span slStatusIndicatorDetail>Last response 4 hours ago</span>
      </span>
    </div>
  `,
})
export class StatusIndicatorDetailExample {}
