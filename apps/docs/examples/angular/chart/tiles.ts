import { Component } from '@angular/core';
import { SlChart } from '@slotted/angular/chart';
import { SlGrid } from '@slotted/angular/grid';

@Component({
  selector: 'app-chart-tiles',
  imports: [SlChart, SlGrid],
  template: `
    <div slGrid [columns]="2" [gap]="4">
      <figure
        slChart
        description="Last 6 months"
        size="sm"
        title="Revenue"
        toolbar="hover"
        variant="card"
        [data]="monthly"
        [series]="revenue"
        [x]="x"
      ></figure>

      <figure
        slChart
        description="Ordered by volume"
        palette="sequential"
        size="sm"
        title="Orders by channel"
        toolbar="none"
        variant="card"
        [data]="orders"
        [series]="bars"
        [x]="x"
      ></figure>

      <figure
        slChart
        palette="focus"
        size="sm"
        title="Web against the other channels"
        toolbar="none"
        variant="card"
        [data]="orders"
        [series]="lines"
        [x]="x"
      ></figure>

      <figure
        slChart
        size="sm"
        texture
        title="Deliveries"
        toolbar="none"
        variant="card"
        [data]="deliveries"
        [series]="outcomes"
        [x]="x"
      ></figure>
    </div>
  `,
})
export class ChartTilesExample {
  protected readonly monthly = [
    { month: 'Jan', revenue: 42 },
    { month: 'Feb', revenue: 48 },
    { month: 'Mar', revenue: 45 },
    { month: 'Apr', revenue: 53 },
    { month: 'May', revenue: 61 },
    { month: 'Jun', revenue: 58 },
  ] as const;

  protected readonly orders = [
    { month: 'Jan', store: 320, web: 210, marketplace: 140 },
    { month: 'Feb', store: 340, web: 245, marketplace: 150 },
    { month: 'Mar', store: 310, web: 270, marketplace: 190 },
    { month: 'Apr', store: 365, web: 310, marketplace: 220 },
  ] as const;

  protected readonly deliveries = [
    { month: 'Jan', delivered: 910, late: 64 },
    { month: 'Feb', delivered: 980, late: 52 },
    { month: 'Mar', delivered: 1020, late: 71 },
    { month: 'Apr', delivered: 1105, late: 48 },
  ] as const;

  protected readonly revenue = [
    { kind: 'line', field: 'revenue', label: 'Revenue', markers: 'last' },
  ] as const;

  protected readonly bars = [
    { kind: 'bar', field: 'store', label: 'Store' },
    { kind: 'bar', field: 'web', label: 'Web' },
    { kind: 'bar', field: 'marketplace', label: 'Marketplace' },
  ] as const;

  protected readonly lines = [
    { kind: 'line', field: 'web', label: 'Web' },
    { kind: 'line', field: 'store', label: 'Store' },
    { kind: 'line', field: 'marketplace', label: 'Marketplace' },
  ] as const;

  protected readonly outcomes = [
    { kind: 'bar', field: 'delivered', label: 'Delivered', slot: 5 },
    { kind: 'bar', field: 'late', label: 'Late', tone: 'danger' },
  ] as const;

  protected readonly x = { field: 'month' } as const;
}
