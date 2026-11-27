import { Component } from '@angular/core';
import { SlStatusIndicator } from '@slotted/angular/status-indicator';

@Component({
  selector: 'app-status-indicator-basic',
  imports: [SlStatusIndicator],
  template: `<span slStatusIndicator status="success">Order SO-20418 delivered</span>`,
})
export class StatusIndicatorBasic {}
