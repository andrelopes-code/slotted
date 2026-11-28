import { Component } from '@angular/core';
import { SlChart } from '@slotted/angular/chart';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-chart-areas',
  imports: [SlChart, SlStack],
  template: `
    <div slStack [gap]="6">
      <figure
        slChart
        size="sm"
        title="Orders per week, linear"
        [data]="weekly"
        [series]="orders"
        [x]="x"
      ></figure>

      <figure
        slChart
        size="sm"
        stackMode="percent"
        title="Share of orders by channel, monotone"
        [data]="weekly"
        [series]="shares"
        [x]="x"
      ></figure>

      <figure
        slChart
        size="sm"
        title="Stock on hand, step"
        [data]="weekly"
        [series]="stock"
        [x]="x"
      ></figure>
    </div>
  `,
})
export class ChartAreasExample {
  protected readonly weekly = [
    { week: 'W1', orders: 120, stock: 900, store: 60, web: 30, marketplace: 30 },
    { week: 'W2', orders: 138, stock: 780, store: 62, web: 32, marketplace: 44 },
    { week: 'W3', orders: 131, stock: 1020, store: 58, web: 36, marketplace: 37 },
    { week: 'W4', orders: 156, stock: 860, store: 55, web: 40, marketplace: 61 },
    { week: 'W5', orders: 149, stock: 940, store: 54, web: 42, marketplace: 53 },
    { week: 'W6', orders: 172, stock: 820, store: 52, web: 46, marketplace: 74 },
  ] as const;

  protected readonly orders = [{ kind: 'line', field: 'orders', label: 'Orders' }] as const;

  protected readonly shares = [
    { kind: 'area', field: 'store', label: 'Store', stack: 'total', curve: 'monotone' },
    { kind: 'area', field: 'web', label: 'Web', stack: 'total', curve: 'monotone' },
    { kind: 'area', field: 'marketplace', label: 'Marketplace', stack: 'total', curve: 'monotone' },
  ] as const;

  protected readonly stock = [
    { kind: 'line', field: 'stock', label: 'Units in stock', curve: 'step', markers: 'all' },
  ] as const;

  protected readonly x = { field: 'week' } as const;
}
