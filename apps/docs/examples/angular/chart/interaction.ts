import { Component, computed, signal } from '@angular/core';
import { SlChart } from '@slotted/angular/chart';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-chart-interaction',
  imports: [SlChart, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <figure
        slChart
        rangeSelectable
        selectable
        title="Daily sessions"
        zoomable
        [(range)]="range"
        [(selection)]="selection"
        [(zoom)]="zoom"
        [data]="daily"
        [series]="sessions"
        [x]="x"
      ></figure>

      <p slText size="sm" tone="muted">
        Point: {{ selection()?.key ?? 'none' }}. Range: {{ rangeText() }}. Visible: {{ visible() }}.
      </p>
    </div>
  `,
})
export class ChartInteractionExample {
  protected readonly selection = signal<{ series: string; key: string } | null>(null);

  protected readonly range = signal<{ from: string; to: string } | null>(null);

  protected readonly zoom = signal({ start: 0, end: 1 });

  protected readonly rangeText = computed(() => {
    const range = this.range();

    return range ? `${range.from} to ${range.to}` : 'none';
  });

  protected readonly visible = computed(
    () => `${Math.round(this.zoom().start * 100)}% to ${Math.round(this.zoom().end * 100)}%`,
  );

  protected readonly daily = [
    { day: 'Mar 2', sessions: 1840 },
    { day: 'Mar 3', sessions: 1920 },
    { day: 'Mar 4', sessions: 2105 },
    { day: 'Mar 5', sessions: 1980 },
    { day: 'Mar 6', sessions: 2210 },
    { day: 'Mar 9', sessions: 2480 },
    { day: 'Mar 10', sessions: 2390 },
    { day: 'Mar 11', sessions: 2310 },
    { day: 'Mar 12', sessions: 2560 },
    { day: 'Mar 13', sessions: 2680 },
    { day: 'Mar 16', sessions: 2740 },
    { day: 'Mar 17', sessions: 2620 },
  ] as const;

  protected readonly sessions = [{ kind: 'area', field: 'sessions', label: 'Sessions' }] as const;

  protected readonly x = { field: 'day' } as const;
}
