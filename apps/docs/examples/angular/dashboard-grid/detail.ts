import { Component, signal } from '@angular/core';
import {
  SlDashboardGrid,
  SlDashboardWidget,
  SlDashboardWidgetDetail,
} from '@slotted/angular/dashboard-grid';
import type { DashboardLayout } from '@slotted/angular/dashboard-grid';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-dashboard-grid-detail',
  imports: [SlDashboardGrid, SlDashboardWidget, SlDashboardWidgetDetail, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slDashboardGrid aria-label="Warehouse overview" [defaultLayout]="layout">
        <sl-dashboard-widget detailHref="#revenue" title="Revenue" value="revenue">
          <p slText size="lg">€48,200</p>
        </sl-dashboard-widget>
        <sl-dashboard-widget
          detailable
          title="Open orders"
          value="open-orders"
          (detail)="opened.set('Open orders opened in a panel.')"
        >
          <p slText size="lg">1,284</p>
        </sl-dashboard-widget>
        <sl-dashboard-widget title="Carriers" value="carriers">
          <a slDashboardWidgetDetail href="#carriers"></a>
          <p slText size="lg">3 active</p>
        </sl-dashboard-widget>
      </div>
      <p slText size="sm" tone="muted">{{ opened() }}</p>
    </div>
  `,
})
export class DashboardGridDetailExample {
  protected readonly opened = signal('Nothing opened yet.');
  protected readonly layout: DashboardLayout = [
    { key: 'revenue', x: 0, y: 0, w: 4, h: 2 },
    { key: 'open-orders', x: 4, y: 0, w: 4, h: 2 },
    { key: 'carriers', x: 8, y: 0, w: 4, h: 2 },
  ];
}
