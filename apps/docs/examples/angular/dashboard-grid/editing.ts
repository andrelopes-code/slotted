import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlDashboardGrid, SlDashboardWidget } from '@slotted/angular/dashboard-grid';
import type { DashboardLayout, DashboardLayoutRequest } from '@slotted/angular/dashboard-grid';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-dashboard-grid-editing',
  imports: [SlButton, SlDashboardGrid, SlDashboardWidget, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline align="center" justify="between">
        <p slText size="sm" tone="muted">{{ last() }}</p>
        <button slButton (click)="editing.set(true)">Edit layout</button>
      </div>
      <div
        slDashboardGrid
        aria-label="Warehouse overview"
        [(editing)]="editing"
        [(layout)]="layout"
        (layoutChangeRequest)="handleLayoutRequest($event)"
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
        <sl-dashboard-widget title="Returns" value="returns">
          <p slText size="lg">9 today</p>
        </sl-dashboard-widget>
      </div>
    </div>
  `,
})
export class DashboardGridEditingExample {
  protected readonly layout = signal<DashboardLayout>([
    { key: 'open-orders', x: 0, y: 0, w: 4, h: 2 },
    { key: 'late-pickups', x: 4, y: 0, w: 4, h: 2 },
    { key: 'low-stock', x: 8, y: 0, w: 4, h: 2 },
    { key: 'returns', x: 0, y: 2, w: 4, h: 2, hidden: true },
  ]);
  protected readonly editing = signal(false);
  protected readonly last = signal('No request yet.');

  protected handleLayoutRequest(request: DashboardLayoutRequest) {
    this.last.set(`Last request: ${request.change.kind} (${request.reason}).`);
  }
}
