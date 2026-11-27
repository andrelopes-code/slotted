import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlStatusIndicator } from '@slotted/angular/status-indicator';

@Component({
  selector: 'app-status-indicator-pulse',
  imports: [SlStack, SlStatusIndicator],
  template: `
    <div slStack [gap]="3">
      <span slStatusIndicator pulse status="info">Reindexing the product catalog</span>
      <span slStatusIndicator pulse status="warning">Stock falling at the Rotterdam hub</span>
      <span slStatusIndicator mark="icon" pulse status="info">Syncing carrier rates</span>
      <span slStatusIndicator status="success">Catalog indexed on Tuesday</span>
    </div>
  `,
})
export class StatusIndicatorPulse {}
