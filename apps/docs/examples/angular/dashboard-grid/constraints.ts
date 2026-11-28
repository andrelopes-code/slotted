import { Component } from '@angular/core';
import { SlDashboardGrid, SlDashboardWidget } from '@slotted/angular/dashboard-grid';
import type { DashboardLayout } from '@slotted/angular/dashboard-grid';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-dashboard-grid-constraints',
  imports: [SlDashboardGrid, SlDashboardWidget, SlText],
  template: `
    <div slDashboardGrid aria-label="Warehouse overview" defaultEditing [defaultLayout]="layout">
      <sl-dashboard-widget [movable]="false" title="Daily revenue" value="revenue">
        <p slText size="lg">€48,200</p>
      </sl-dashboard-widget>
      <sl-dashboard-widget [removable]="false" title="Open orders" value="open-orders">
        <p slText size="lg">1,284</p>
      </sl-dashboard-widget>
      <sl-dashboard-widget
        [minColumns]="4"
        [minRows]="3"
        title="Orders by carrier"
        value="carriers"
      >
        <p slText>Northwind Freight 612, Harbor Express 441, Alpine Post 231.</p>
      </sl-dashboard-widget>
      <sl-dashboard-widget [resizable]="false" title="Dock schedule" value="dock-schedule">
        <p slText>14 arrivals today.</p>
      </sl-dashboard-widget>
    </div>
  `,
})
export class DashboardGridConstraintsExample {
  protected readonly layout: DashboardLayout = [
    { key: 'revenue', x: 0, y: 0, w: 3, h: 2 },
    { key: 'open-orders', x: 0, y: 2, w: 3, h: 2 },
    { key: 'carriers', x: 3, y: 0, w: 6, h: 3 },
    { key: 'dock-schedule', x: 9, y: 0, w: 3, h: 2 },
  ];
}
