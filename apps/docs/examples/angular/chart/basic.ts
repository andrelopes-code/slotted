import { Component } from '@angular/core';
import { SlChart } from '@slotted/angular/chart';

@Component({
  selector: 'app-chart-basic',
  imports: [SlChart],
  template: `
    <figure
      slChart
      description="Thousands of dollars, January to June"
      help="Revenue recognized in the month, excluding taxes."
      title="Revenue and cost"
      [data]="monthly"
      [series]="series"
      [x]="x"
    ></figure>
  `,
})
export class ChartBasicExample {
  protected readonly monthly = [
    { month: 'Jan', revenue: 42, cost: 30, target: 40 },
    { month: 'Feb', revenue: 48, cost: 32, target: 44 },
    { month: 'Mar', revenue: 45, cost: 35, target: 48 },
    { month: 'Apr', revenue: 53, cost: 34, target: 52 },
    { month: 'May', revenue: 61, cost: 38, target: 56 },
    { month: 'Jun', revenue: 58, cost: 41, target: 60 },
  ] as const;

  protected readonly series = [
    { kind: 'line', field: 'revenue', label: 'Revenue', markers: 'last' },
    { kind: 'line', field: 'cost', label: 'Cost', markers: 'last' },
    { kind: 'line', field: 'target', label: 'Target', tone: 'neutral', stroke: 'dashed' },
  ] as const;

  protected readonly x = { field: 'month' } as const;
}
