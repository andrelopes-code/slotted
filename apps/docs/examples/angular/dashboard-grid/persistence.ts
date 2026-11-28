import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  persistedDashboardLayout,
  SlDashboardGrid,
  SlDashboardWidget,
} from '@slotted/angular/dashboard-grid';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-dashboard-grid-persistence',
  imports: [SlButton, SlDashboardGrid, SlDashboardWidget, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="2">
        <button slButton (click)="editing.set(true)">Edit layout</button>
        <button slButton variant="outline" (click)="persisted.clear()">Forget layout</button>
      </div>
      <div
        slDashboardGrid
        aria-label="Warehouse overview"
        [defaultLayout]="persisted.defaultLayout"
        [(editing)]="editing"
        [(layout)]="persisted.layout"
      >
        <sl-dashboard-widget title="Open orders" value="open-orders">
          <p slText size="lg">1,284</p>
        </sl-dashboard-widget>
        <sl-dashboard-widget title="Late pickups" value="late-pickups">
          <p slText size="lg">17</p>
        </sl-dashboard-widget>
        <sl-dashboard-widget title="Low stock" value="low-stock">
          <p slText size="lg">42 products</p>
        </sl-dashboard-widget>
      </div>
    </div>
  `,
})
export class DashboardGridPersistenceExample {
  protected readonly editing = signal(false);
  protected readonly persisted = persistedDashboardLayout({
    key: 'northwind-warehouse-overview',
    defaultLayout: [
      { key: 'open-orders', x: 0, y: 0, w: 4, h: 2 },
      { key: 'late-pickups', x: 4, y: 0, w: 4, h: 2 },
      { key: 'low-stock', x: 8, y: 0, w: 4, h: 2 },
    ],
  });
}
