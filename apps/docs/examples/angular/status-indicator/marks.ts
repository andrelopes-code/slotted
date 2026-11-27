import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlStatusIndicator } from '@slotted/angular/status-indicator';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-status-indicator-marks',
  imports: [SlInline, SlStack, SlStatusIndicator, SlText],
  template: `
    <div slInline [gap]="8" align="start">
      <div slStack [gap]="3">
        <p slText size="sm" tone="muted">Dot</p>
        <span slStatusIndicator status="neutral">Draft</span>
        <span slStatusIndicator status="info">In transit</span>
        <span slStatusIndicator status="success">Paid</span>
        <span slStatusIndicator status="warning">Backordered</span>
        <span slStatusIndicator status="danger">Declined</span>
        <span slStatusIndicator status="unknown">Not counted</span>
      </div>
      <div slStack [gap]="3">
        <p slText size="sm" tone="muted">Icon</p>
        <span slStatusIndicator mark="icon" status="neutral">Draft</span>
        <span slStatusIndicator mark="icon" status="info">In transit</span>
        <span slStatusIndicator mark="icon" status="success">Paid</span>
        <span slStatusIndicator mark="icon" status="warning">Backordered</span>
        <span slStatusIndicator mark="icon" status="danger">Declined</span>
        <span slStatusIndicator mark="icon" status="unknown">Not counted</span>
      </div>
    </div>
  `,
})
export class StatusIndicatorMarks {}
