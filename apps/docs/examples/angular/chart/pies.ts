import { Component } from '@angular/core';
import { SlChart } from '@slotted/angular/chart';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-chart-pies',
  imports: [SlChart, SlStack],
  template: `
    <div slStack [gap]="6">
      <figure
        slChart
        title="Revenue by region"
        [data]="regions"
        [series]="pie"
        [x]="region"
      ></figure>

      <figure
        slChart
        legendValues
        title="Support tickets by status"
        [data]="tickets"
        [series]="donut"
        [x]="status"
      ></figure>
    </div>
  `,
})
export class ChartPiesExample {
  protected readonly regions = [
    { region: 'North America', revenue: 412, slot: 1 },
    { region: 'Europe', revenue: 318, slot: 2 },
    { region: 'Asia Pacific', revenue: 226, slot: 3 },
    { region: 'Latin America', revenue: 94, slot: 5 },
  ] as const;

  protected readonly tickets = [
    { status: 'Open', count: 24, tone: 'warning' },
    { status: 'Waiting on customer', count: 41, tone: 'info' },
    { status: 'Resolved', count: 132, tone: 'success' },
    { status: 'Escalated', count: 9, tone: 'danger' },
  ] as const;

  protected readonly pie = [
    { kind: 'pie', field: 'revenue', label: 'Revenue', labels: true, slotField: 'slot' },
  ] as const;

  protected readonly donut = [
    { kind: 'pie', field: 'count', label: 'Tickets', innerRadius: 0.64, toneField: 'tone' },
  ] as const;

  protected readonly region = { field: 'region' } as const;

  protected readonly status = { field: 'status' } as const;
}
