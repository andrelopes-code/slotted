import { Component } from '@angular/core';
import { SlCodeBlock } from '@slotted/angular/code-block';

const SOURCE = `export function reorderPoint(demand: number, leadDays: number, safety: number) {
  const leadTimeDemand = demand * leadDays;

  return Math.ceil(leadTimeDemand) + safety;
}`;

@Component({
  selector: 'app-code-block-basic',
  imports: [SlCodeBlock],
  template: `<div
    slCodeBlock
    [code]="source"
    language="ts"
    lineNumbers
    title="reorder-point.ts"
  ></div>`,
})
export class CodeBlockBasic {
  protected readonly source = SOURCE;
}
