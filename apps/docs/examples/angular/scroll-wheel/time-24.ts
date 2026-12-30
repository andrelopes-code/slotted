import { Component, signal } from '@angular/core';
import {
  SlScrollWheel,
  SlScrollWheelColumn,
  SlScrollWheelSeparator,
} from '@slotted/angular/scroll-wheel';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const pad = (value: number) => String(value).padStart(2, '0');

@Component({
  selector: 'app-scroll-wheel-time-24',
  imports: [SlScrollWheel, SlScrollWheelColumn, SlScrollWheelSeparator, SlStack, SlText],
  template: `
    <div slStack align="center" [gap]="3">
      <div slScrollWheel aria-label="Departure time">
        <div slScrollWheelColumn aria-label="Hour" [options]="hours" [(value)]="hour"></div>
        <span slScrollWheelSeparator>:</span>
        <div
          slScrollWheelColumn
          aria-label="Minute"
          loop
          [options]="minutes"
          [(value)]="minute"
        ></div>
      </div>
      <span slText size="sm" tone="muted"
        >Truck 14 departs Reno at {{ hour() }}:{{ minute() }}</span
      >
    </div>
  `,
})
export class ScrollWheelTime24 {
  protected readonly hours = Array.from({ length: 24 }, (_, hour) => ({
    label: pad(hour),
    value: pad(hour),
  }));
  protected readonly minutes = Array.from({ length: 60 }, (_, minute) => ({
    label: pad(minute),
    value: pad(minute),
  }));
  protected readonly hour = signal('09');
  protected readonly minute = signal('41');
}
