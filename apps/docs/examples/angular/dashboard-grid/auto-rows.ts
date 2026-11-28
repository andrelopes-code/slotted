import { Component } from '@angular/core';
import { SlDashboardGrid, SlDashboardWidget } from '@slotted/angular/dashboard-grid';
import type { DashboardLayout } from '@slotted/angular/dashboard-grid';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-dashboard-grid-auto-rows',
  imports: [SlDashboardGrid, SlDashboardWidget, SlStack, SlText],
  template: `
    <div slDashboardGrid aria-label="Warehouse overview" [defaultLayout]="layout">
      <sl-dashboard-widget [maxRows]="4" rows="auto" title="Dock notes" value="dock-notes">
        <div slStack [gap]="2">
          <p slText>Door 3 closed for a leveler repair until 14:00.</p>
          <p slText>Harbor Express arrives 40 minutes early.</p>
          <p slText>Alpine Post needs two pallets re-labeled.</p>
          <p slText>Door 7 holds a cold-chain delivery.</p>
          <p slText>Forklift 2 is out for service.</p>
          <p slText>Night shift hands over at 22:00.</p>
        </div>
      </sl-dashboard-widget>
      <sl-dashboard-widget rows="auto" title="Shift summary" value="shift-summary">
        <p slText>6 packers on shift.</p>
      </sl-dashboard-widget>
    </div>
  `,
})
export class DashboardGridAutoRowsExample {
  protected readonly layout: DashboardLayout = [
    { key: 'dock-notes', x: 0, y: 0, w: 6, h: 2 },
    { key: 'shift-summary', x: 6, y: 0, w: 6, h: 2 },
  ];
}
