import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlDashboardGrid,
  SlDashboardWidget,
  SlDashboardWidgetEmptyAction,
  SlDashboardWidgetSkeleton,
} from '@slotted/angular/dashboard-grid';
import type { DashboardLayout } from '@slotted/angular/dashboard-grid';
import { SlSkeletonText } from '@slotted/angular/skeleton';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-dashboard-grid-states',
  imports: [
    SlButton,
    SlDashboardGrid,
    SlDashboardWidget,
    SlDashboardWidgetEmptyAction,
    SlDashboardWidgetSkeleton,
    SlSkeletonText,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <div slDashboardGrid aria-label="Warehouse overview" [defaultLayout]="layout">
        <sl-dashboard-widget loading title="Open orders" value="open-orders" />
        <sl-dashboard-widget loading title="Top products" value="top-products">
          <div slDashboardWidgetSkeleton slSkeletonText [lines]="4"></div>
        </sl-dashboard-widget>
        <sl-dashboard-widget busy title="Shipments" value="shipments">
          <p slText size="lg">386 today</p>
        </sl-dashboard-widget>
        <sl-dashboard-widget
          emptyDescription="Returns appear here when a customer opens one."
          emptyTitle="No returns today"
          status="empty"
          title="Returns"
          value="returns"
        >
          <button slButton slDashboardWidgetEmptyAction>Record a return</button>
        </sl-dashboard-widget>
        <sl-dashboard-widget
          errorDescription="The carrier service did not answer."
          errorTitle="Dock schedule unavailable"
          retryable
          status="error"
          title="Dock schedule"
          value="dock-schedule"
          (retry)="retries.set(retries() + 1)"
        />
      </div>
      <p slText size="sm" tone="muted">Try again pressed {{ retries() }} times.</p>
    </div>
  `,
})
export class DashboardGridStatesExample {
  protected readonly retries = signal(0);
  protected readonly layout: DashboardLayout = [
    { key: 'open-orders', x: 0, y: 0, w: 4, h: 3 },
    { key: 'top-products', x: 4, y: 0, w: 4, h: 3 },
    { key: 'shipments', x: 8, y: 0, w: 4, h: 3 },
    { key: 'returns', x: 0, y: 3, w: 6, h: 3 },
    { key: 'dock-schedule', x: 6, y: 3, w: 6, h: 3 },
  ];
}
