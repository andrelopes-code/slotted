import { Component } from '@angular/core';
import { SlDashboardGrid, SlDashboardWidget } from '@slotted/angular/dashboard-grid';
import type { DashboardLayout } from '@slotted/angular/dashboard-grid';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-dashboard-grid-basic',
  imports: [SlDashboardGrid, SlDashboardWidget, SlText],
  template: `
    <div slDashboardGrid aria-label="Warehouse overview" [columns]="12" [defaultLayout]="layout">
      <sl-dashboard-widget title="Open orders" value="open-orders">
        <p slText size="lg">1,284</p>
      </sl-dashboard-widget>
      <sl-dashboard-widget title="Late pickups" value="late-pickups">
        <p slText size="lg">17</p>
      </sl-dashboard-widget>
      <sl-dashboard-widget title="Low stock" value="low-stock">
        <p slText size="lg">42 products</p>
      </sl-dashboard-widget>
      <sl-dashboard-widget title="Throughput" value="throughput">
        <p slText>318 parcels packed per hour, 6 packers on shift.</p>
      </sl-dashboard-widget>
    </div>
  `,
})
export class DashboardGridBasicExample {
  protected readonly layout: DashboardLayout = [
    { key: 'open-orders', x: 0, y: 0, w: 4, h: 2 },
    { key: 'late-pickups', x: 4, y: 0, w: 4, h: 2 },
    { key: 'low-stock', x: 8, y: 0, w: 4, h: 2 },
    { key: 'throughput', x: 0, y: 2, w: 12, h: 2 },
  ];
}
