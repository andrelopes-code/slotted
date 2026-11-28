import { Component } from '@angular/core';
import {
  provideDashboardGridDefaults,
  SlDashboardGrid,
  SlDashboardWidget,
} from '@slotted/angular/dashboard-grid';
import type { DashboardLayout } from '@slotted/angular/dashboard-grid';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-dashboard-grid-defaults',
  imports: [SlDashboardGrid, SlDashboardWidget, SlStack, SlText],
  providers: [provideDashboardGridDefaults({ columns: 8, headingLevel: 4 })],
  template: `
    <div slStack [gap]="4">
      <p slText size="sm" tone="muted">Inherits eight columns and level 4 headings.</p>
      <div slDashboardGrid aria-label="Orders" [defaultLayout]="inherited">
        <sl-dashboard-widget title="Open orders" value="open-orders">
          <p slText size="lg">1,284</p>
        </sl-dashboard-widget>
        <sl-dashboard-widget title="Late pickups" value="late-pickups">
          <p slText size="lg">17</p>
        </sl-dashboard-widget>
      </div>
      <p slText size="sm" tone="muted">States four columns and level 3 headings.</p>
      <div
        slDashboardGrid
        aria-label="Stock"
        [columns]="4"
        [defaultLayout]="own"
        [headingLevel]="3"
      >
        <sl-dashboard-widget title="Low stock" value="low-stock">
          <p slText size="lg">42</p>
        </sl-dashboard-widget>
        <sl-dashboard-widget title="Returns" value="returns">
          <p slText size="lg">9</p>
        </sl-dashboard-widget>
      </div>
    </div>
  `,
})
export class DashboardGridDefaultsExample {
  protected readonly inherited: DashboardLayout = [
    { key: 'open-orders', x: 0, y: 0, w: 4, h: 2 },
    { key: 'late-pickups', x: 4, y: 0, w: 4, h: 2 },
  ];
  protected readonly own: DashboardLayout = [
    { key: 'low-stock', x: 0, y: 0, w: 2, h: 2 },
    { key: 'returns', x: 2, y: 0, w: 2, h: 2 },
  ];
}
