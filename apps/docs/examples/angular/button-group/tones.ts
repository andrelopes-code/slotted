import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlButtonGroup } from '@slotted/angular/button-group';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-button-group-tones',
  imports: [SlButton, SlButtonGroup, SlStack],
  template: `
    <div slStack [gap]="3">
      <div slButtonGroup aria-label="Order intake" tone="accent">
        <button slButton>New order</button>
        <button slButton>Import</button>
      </div>
      <div slButtonGroup aria-label="Output" tone="secondary">
        <button slButton>Export</button>
        <button slButton>Print</button>
      </div>
      <div slButtonGroup aria-label="Archive" tone="neutral">
        <button slButton>Archive</button>
        <button slButton>Restore</button>
      </div>
      <div slButtonGroup aria-label="Tracking" tone="info">
        <button slButton>Track</button>
        <button slButton>Notify</button>
      </div>
      <div slButtonGroup aria-label="Approval" tone="success">
        <button slButton>Approve</button>
        <button slButton>Reconcile</button>
      </div>
      <div slButtonGroup aria-label="Shipment hold" tone="warning">
        <button slButton>Hold shipment</button>
        <button slButton>Flag</button>
      </div>
      <div slButtonGroup aria-label="Invoice removal" tone="danger">
        <button slButton>Void invoice</button>
        <button slButton>Delete</button>
      </div>
      <div slButtonGroup aria-label="Review" tone="secondary" variant="outline">
        <button slButton>Reject</button>
        <button slButton tone="success">Approve</button>
        <button slButton>Defer</button>
      </div>
    </div>
  `,
})
export class ButtonGroupTones {}
