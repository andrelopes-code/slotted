import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlDashboardGrid,
  SlDashboardWidget,
  SlDashboardWidgetActions,
  SlDashboardWidgetFooter,
} from '@slotted/angular/dashboard-grid';
import type { DashboardLayout } from '@slotted/angular/dashboard-grid';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-dashboard-grid-content',
  imports: [
    SlButton,
    SlDashboardGrid,
    SlDashboardWidget,
    SlDashboardWidgetActions,
    SlDashboardWidgetFooter,
    SlText,
  ],
  template: `
    <div slDashboardGrid aria-label="Warehouse overview" [defaultLayout]="layout">
      <sl-dashboard-widget
        description="Last twelve weeks, all channels"
        help="Net of returns and discounts, in euros."
        title="Revenue by week"
        value="revenue"
      >
        <button slButton slDashboardWidgetActions size="sm">Export</button>
        <p slText size="lg">€48,200</p>
        <p slDashboardWidgetFooter slText size="sm" tone="muted">Updated 4 minutes ago</p>
      </sl-dashboard-widget>
      <sl-dashboard-widget description="Waiting to ship" title="Open orders" value="open-orders">
        <p slText size="lg">1,284</p>
      </sl-dashboard-widget>
    </div>
  `,
})
export class DashboardGridContentExample {
  protected readonly layout: DashboardLayout = [
    { key: 'revenue', x: 0, y: 0, w: 8, h: 3 },
    { key: 'open-orders', x: 8, y: 0, w: 4, h: 3 },
  ];
}
