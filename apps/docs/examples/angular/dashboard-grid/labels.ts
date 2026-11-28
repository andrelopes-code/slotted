import { Component } from '@angular/core';
import { SlDashboardGrid, SlDashboardWidget } from '@slotted/angular/dashboard-grid';
import type { DashboardLayout } from '@slotted/angular/dashboard-grid';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-dashboard-grid-labels',
  imports: [SlDashboardGrid, SlDashboardWidget, SlText],
  template: `
    <div
      slDashboardGrid
      aria-label="Warehouse overview"
      defaultEditing
      [defaultLayout]="layout"
      [messages]="messages"
    >
      <sl-dashboard-widget title="Open orders" value="open-orders">
        <p slText size="lg">1,284</p>
      </sl-dashboard-widget>
      <sl-dashboard-widget title="Late pickups" value="late-pickups">
        <p slText size="lg">17</p>
      </sl-dashboard-widget>
      <sl-dashboard-widget title="Returns" value="returns">
        <p slText size="lg">9 today</p>
      </sl-dashboard-widget>
    </div>
  `,
})
export class DashboardGridLabelsExample {
  protected readonly messages = {
    add: 'Add a widget',
    cancel: 'Discard changes',
    done: 'Save layout',
    editBar: 'Layout tools',
    reset: 'Restore defaults',
  };
  protected readonly layout: DashboardLayout = [
    { key: 'open-orders', x: 0, y: 0, w: 4, h: 2 },
    { key: 'late-pickups', x: 4, y: 0, w: 4, h: 2 },
    { key: 'returns', x: 8, y: 0, w: 4, h: 2, hidden: true },
  ];
}
