import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlDashboardGrid, SlDashboardWidget } from '@slotted/angular/dashboard-grid';
import type { DashboardLayout } from '@slotted/angular/dashboard-grid';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-dashboard-grid-edit-bar',
  imports: [SlButton, SlDashboardGrid, SlDashboardWidget, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="2">
        <button slButton [disabled]="editing()" (click)="editing.set(true)">Edit layout</button>
        <button slButton [disabled]="!editing()" (click)="grid.commitEditing()">Save</button>
        <button slButton variant="outline" [disabled]="!editing()" (click)="grid.cancelEditing()">
          Discard
        </button>
      </div>
      <div
        slDashboardGrid
        #grid="slDashboardGrid"
        aria-label="Warehouse overview"
        [defaultLayout]="layout"
        [editBar]="false"
        [(editing)]="editing"
      >
        <sl-dashboard-widget title="Open orders" value="open-orders">
          <p slText size="lg">1,284</p>
        </sl-dashboard-widget>
        <sl-dashboard-widget title="Late pickups" value="late-pickups">
          <p slText size="lg">17</p>
        </sl-dashboard-widget>
      </div>
    </div>
  `,
})
export class DashboardGridEditBarExample {
  protected readonly editing = signal(false);
  protected readonly layout: DashboardLayout = [
    { key: 'open-orders', x: 0, y: 0, w: 6, h: 2 },
    { key: 'late-pickups', x: 6, y: 0, w: 6, h: 2 },
  ];
}
