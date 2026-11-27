import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import {
  SlStatusIndicator,
  type StatusIndicatorLive,
  type StatusIndicatorStatus,
} from '@slotted/angular/status-indicator';
import { SlText } from '@slotted/angular/typography';

interface Reading {
  readonly status: StatusIndicatorStatus;
  readonly words: string;
}

interface Row {
  readonly live: StatusIndicatorLive;
  readonly readings: readonly [Reading, Reading];
}

const ROWS: readonly Row[] = [
  {
    live: 'off',
    readings: [
      { status: 'success', words: 'Pick queue clear' },
      { status: 'warning', words: 'Pick queue backed up' },
    ],
  },
  {
    live: 'polite',
    readings: [
      { status: 'info', words: 'Syncing inventory' },
      { status: 'success', words: 'Inventory synced' },
    ],
  },
  {
    live: 'assertive',
    readings: [
      { status: 'success', words: 'Rotterdam hub online' },
      { status: 'danger', words: 'Rotterdam hub offline' },
    ],
  },
];

@Component({
  selector: 'app-status-indicator-live',
  imports: [SlButton, SlInline, SlStack, SlStatusIndicator, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline>
        <button slButton size="sm" variant="outline" (click)="changed.set(!changed())">
          Change the statuses
        </button>
      </div>
      @for (row of rows; track row.live) {
        <div slInline [gap]="3" align="center" justify="between">
          <p slText size="sm" tone="muted">live="{{ row.live }}"</p>
          <span slStatusIndicator [live]="row.live" [status]="row.readings[index()].status">
            {{ row.readings[index()].words }}
          </span>
        </div>
      }
    </div>
  `,
})
export class StatusIndicatorLiveExample {
  protected readonly rows = ROWS;
  protected readonly changed = signal(false);
  protected readonly index = computed(() => (this.changed() ? 1 : 0));
}
