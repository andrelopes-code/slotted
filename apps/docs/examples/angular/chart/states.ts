import { Component, signal } from '@angular/core';
import { SlChart } from '@slotted/angular/chart';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-chart-states',
  imports: [SlChart, SlStack],
  template: `
    <div slStack [gap]="6">
      <figure
        slChart
        loading
        size="sm"
        title="Loading"
        [data]="monthly"
        [series]="both"
        [x]="x"
      ></figure>

      <figure slChart size="sm" title="No data" [data]="[]" [series]="revenue" [x]="x"></figure>

      <figure
        slChart
        size="sm"
        title="Every series hidden"
        [data]="monthly"
        [hidden]="everySeries"
        [series]="both"
        [x]="x"
      ></figure>

      <figure
        slChart
        size="sm"
        title="Failed, then retried"
        [data]="monthly"
        [error]="failed()"
        [series]="revenue"
        [x]="x"
        (retry)="failed.set(false)"
      ></figure>
    </div>
  `,
})
export class ChartStatesExample {
  protected readonly failed = signal(true);

  protected readonly monthly = [
    { month: 'Jan', revenue: 42, cost: 30 },
    { month: 'Feb', revenue: 48, cost: 32 },
    { month: 'Mar', revenue: 45, cost: 35 },
    { month: 'Apr', revenue: 53, cost: 34 },
  ] as const;

  protected readonly revenue = [{ kind: 'line', field: 'revenue', label: 'Revenue' }] as const;

  protected readonly both = [
    { kind: 'line', field: 'revenue', label: 'Revenue' },
    { kind: 'line', field: 'cost', label: 'Cost' },
  ] as const;

  protected readonly everySeries = ['revenue', 'cost'];

  protected readonly x = { field: 'month' } as const;
}
