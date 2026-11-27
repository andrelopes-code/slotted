import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-scale',
  imports: [SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <span slText size="xs">Updated 4 minutes ago</span>
      <span slText size="sm">Dock 4, inbound</span>
      <span slText size="md">Order 48213 shipped</span>
      <span slText size="lg">Carrier: Maersk Line</span>
      <span slText size="xl">Inventory: 12,480 units</span>
      <span slText size="2xl">Revenue: $84,210</span>
      <span slText size="3xl">Backlog: 37 orders</span>
    </div>
  `,
})
export class TypographyScale {}
