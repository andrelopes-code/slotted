import { Component, computed, signal } from '@angular/core';
import { SlScrollWheel, SlScrollWheelColumn } from '@slotted/angular/scroll-wheel';

function lengthOf(month: string, year: string) {
  return new Date(Number(year), Number(month), 0).getDate();
}

@Component({
  selector: 'app-scroll-wheel-date',
  imports: [SlScrollWheel, SlScrollWheelColumn],
  template: `
    <div slScrollWheel aria-label="Invoice date">
      <div
        slScrollWheelColumn
        aria-label="Month"
        loop
        [options]="months"
        [value]="month()"
        (valueChange)="changeMonth($event)"
      ></div>
      <div slScrollWheelColumn aria-label="Day" loop [options]="days()" [(value)]="day"></div>
      <div
        slScrollWheelColumn
        aria-label="Year"
        [options]="years"
        [value]="year()"
        (valueChange)="changeYear($event)"
      ></div>
    </div>
  `,
})
export class ScrollWheelDate {
  protected readonly months = Array.from({ length: 12 }, (_, at) => ({
    label: new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date(2026, at, 1)),
    value: String(at + 1),
  }));
  protected readonly years = Array.from({ length: 11 }, (_, at) => ({
    label: String(2020 + at),
    value: String(2020 + at),
  }));
  protected readonly day = signal('29');
  protected readonly month = signal('1');
  protected readonly year = signal('2026');

  /** The days a month does not have stay drawn, and the wheel steps over them. */
  protected readonly days = computed(() => {
    const length = lengthOf(this.month(), this.year());

    return Array.from({ length: 31 }, (_, at) => ({
      disabled: at >= length,
      label: String(at + 1),
      value: String(at + 1),
    }));
  });

  /* A day the new month does not have moves to its last day. */
  protected changeMonth(next: string) {
    this.month.set(next);
    this.day.set(String(Math.min(Number(this.day()), lengthOf(next, this.year()))));
  }

  protected changeYear(next: string) {
    this.year.set(next);
    this.day.set(String(Math.min(Number(this.day()), lengthOf(this.month(), next))));
  }
}
