import { Component } from '@angular/core';
import { SlChart } from '@slotted/angular/chart';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-chart-bars',
  imports: [SlChart, SlStack],
  template: `
    <div slStack [gap]="6">
      <figure
        slChart
        size="sm"
        title="Orders by channel, grouped"
        [data]="orders"
        [series]="grouped"
        [x]="month"
      ></figure>

      <figure
        slChart
        size="sm"
        title="Orders by channel, stacked"
        [data]="orders"
        [series]="stacked"
        [x]="month"
      ></figure>

      <figure
        slChart
        orientation="horizontal"
        size="sm"
        title="Revenue by region, horizontal"
        [data]="regions"
        [series]="ranking"
        [x]="region"
      ></figure>
    </div>
  `,
})
export class ChartBarsExample {
  protected readonly orders = [
    { month: 'Jan', store: 320, web: 210, marketplace: 140 },
    { month: 'Feb', store: 340, web: 245, marketplace: 150 },
    { month: 'Mar', store: 310, web: 270, marketplace: 190 },
    { month: 'Apr', store: 365, web: 310, marketplace: 220 },
  ] as const;

  protected readonly regions = [
    { region: 'North America', revenue: 412 },
    { region: 'Europe', revenue: 318 },
    { region: 'Asia Pacific', revenue: 226 },
    { region: 'Latin America', revenue: 94 },
  ] as const;

  protected readonly grouped = [
    { kind: 'bar', field: 'store', label: 'Store' },
    { kind: 'bar', field: 'web', label: 'Web' },
    { kind: 'bar', field: 'marketplace', label: 'Marketplace' },
  ] as const;

  protected readonly stacked = [
    { kind: 'bar', field: 'store', label: 'Store', stack: 'total' },
    { kind: 'bar', field: 'web', label: 'Web', stack: 'total' },
    { kind: 'bar', field: 'marketplace', label: 'Marketplace', stack: 'total' },
  ] as const;

  protected readonly ranking = [
    { kind: 'bar', field: 'revenue', label: 'Revenue', labels: true },
  ] as const;

  protected readonly month = { field: 'month' } as const;

  protected readonly region = { field: 'region' } as const;
}
