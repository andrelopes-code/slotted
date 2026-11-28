import { Component } from '@angular/core';
import { SlChart } from '@slotted/angular/chart';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-chart-tooltip',
  imports: [SlChart, SlStack],
  template: `
    <div slStack [gap]="6">
      <figure
        slChart
        size="sm"
        title="trigger axis, rows sorted by value"
        trigger="axis"
        [activePoint]="point"
        [data]="orders"
        [series]="stacked"
        [tooltip]="sorted"
        [x]="x"
      ></figure>

      <figure
        slChart
        size="sm"
        title="trigger item, line indicator"
        trigger="item"
        [activePoint]="point"
        [data]="orders"
        [series]="lines"
        [tooltip]="lineIndicator"
        [x]="x"
      ></figure>

      <figure
        slChart
        legendValues
        size="sm"
        title="trigger none, values in the legend"
        trigger="none"
        [data]="orders"
        [series]="lines"
        [x]="x"
      ></figure>
    </div>
  `,
})
export class ChartTooltipExample {
  protected readonly orders = [
    { month: 'Jan', store: 320, web: 210, marketplace: 140 },
    { month: 'Feb', store: 340, web: 245, marketplace: 150 },
    { month: 'Mar', store: 310, web: 270, marketplace: 190 },
    { month: 'Apr', store: 365, web: 310, marketplace: 220 },
  ] as const;

  protected readonly stacked = [
    { kind: 'bar', field: 'store', label: 'Store', stack: 'total' },
    { kind: 'bar', field: 'web', label: 'Web', stack: 'total' },
    { kind: 'bar', field: 'marketplace', label: 'Marketplace', stack: 'total' },
  ] as const;

  protected readonly lines = [
    { kind: 'line', field: 'store', label: 'Store' },
    { kind: 'line', field: 'web', label: 'Web' },
    { kind: 'line', field: 'marketplace', label: 'Marketplace' },
  ] as const;

  protected readonly point = { series: 'web', key: 'Mar' };

  protected readonly sorted = { sort: 'desc' } as const;

  protected readonly lineIndicator = { indicator: 'line' } as const;

  protected readonly x = { field: 'month' } as const;
}
