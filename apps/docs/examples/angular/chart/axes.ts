import { Component } from '@angular/core';
import { SlChart } from '@slotted/angular/chart';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-chart-axes',
  imports: [SlChart, SlStack],
  template: `
    <div slStack [gap]="6">
      <figure
        slChart
        grid="both"
        size="sm"
        title="Daily sessions, time axis"
        [data]="daily"
        [series]="sessions"
        [x]="dayAxis"
      ></figure>

      <figure
        slChart
        grid="none"
        size="sm"
        title="Active users, logarithmic scale"
        [data]="users"
        [series]="active"
        [x]="month"
        [y]="logAxis"
      ></figure>

      <figure
        slChart
        size="sm"
        title="Orders and margin, two axes"
        [data]="monthly"
        [series]="ordersAndMargin"
        [x]="month"
        [y]="twoAxes"
      ></figure>
    </div>
  `,
})
export class ChartAxesExample {
  protected readonly daily = [
    { day: '2026-03-02', sessions: 1840 },
    { day: '2026-03-03', sessions: 1920 },
    { day: '2026-03-04', sessions: 2105 },
    { day: '2026-03-05', sessions: 1980 },
    { day: '2026-03-06', sessions: 2210 },
    { day: '2026-03-09', sessions: 2480 },
    { day: '2026-03-10', sessions: 2390 },
    { day: '2026-03-11', sessions: 2310 },
    { day: '2026-03-12', sessions: 2560 },
    { day: '2026-03-13', sessions: 2680 },
  ] as const;

  protected readonly users = [
    { month: 'Jan', active: 800 },
    { month: 'Feb', active: 1600 },
    { month: 'Mar', active: 3200 },
    { month: 'Apr', active: 6400 },
    { month: 'May', active: 12800 },
    { month: 'Jun', active: 25600 },
  ] as const;

  protected readonly monthly = [
    { month: 'Jan', orders: 320, margin: 0.31 },
    { month: 'Feb', orders: 340, margin: 0.34 },
    { month: 'Mar', orders: 310, margin: 0.29 },
    { month: 'Apr', orders: 365, margin: 0.36 },
  ] as const;

  protected readonly sessions = [{ kind: 'area', field: 'sessions', label: 'Sessions' }] as const;

  protected readonly active = [
    { kind: 'line', field: 'active', label: 'Active users', markers: 'all' },
  ] as const;

  protected readonly ordersAndMargin = [
    { kind: 'bar', field: 'orders', label: 'Orders' },
    { kind: 'line', field: 'margin', label: 'Margin', axis: 'end', markers: 'all' },
  ] as const;

  protected readonly dayAxis = {
    field: 'day',
    type: 'time',
    format: { month: 'short', day: 'numeric' },
  } as const;

  protected readonly month = { field: 'month' } as const;

  protected readonly logAxis = { scale: 'log', format: { notation: 'compact' } } as const;

  protected readonly twoAxes = [
    { label: 'Orders' },
    { label: 'Margin', format: { style: 'percent' } },
  ] as const;
}
