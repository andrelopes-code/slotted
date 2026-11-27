import { Component } from '@angular/core';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlDivider } from '@slotted/angular/divider';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlStatusIndicator } from '@slotted/angular/status-indicator';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-status-indicator-context',
  imports: [
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlDivider,
    SlHeading,
    SlInline,
    SlStack,
    SlStatusIndicator,
    SlText,
  ],
  template: `
    <div slCard>
      <div slCardHeader>
        <h2 slHeading size="md">Platform services</h2>
        <p slText size="sm" tone="muted">Checked every minute from the Rotterdam hub.</p>
      </div>
      <div slCardBody>
        <div slStack [gap]="3">
          <div slInline [gap]="3" align="center" justify="between">
            <p slText size="sm">checkout-api</p>
            <span slStatusIndicator size="sm" status="success">Healthy</span>
          </div>
          <hr slDivider />
          <div slInline [gap]="3" align="center" justify="between">
            <p slText size="sm">inventory-sync</p>
            <span slStatusIndicator size="sm" status="warning">Degraded</span>
          </div>
          <hr slDivider />
          <div slInline [gap]="3" align="center" justify="between">
            <p slText size="sm">carrier-gateway</p>
            <span slStatusIndicator size="sm" status="danger">Failed</span>
          </div>
          <hr slDivider />
          <div slInline [gap]="3" align="center" justify="between">
            <p slText size="sm">search-index</p>
            <span slStatusIndicator pulse size="sm" status="info">Reindexing</span>
          </div>
          <hr slDivider />
          <div slInline [gap]="3" align="center" justify="between">
            <p slText size="sm">reporting-etl</p>
            <span slStatusIndicator size="sm" status="unknown">No data</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class StatusIndicatorContext {}
