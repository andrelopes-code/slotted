import { Component, signal } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import type { TimeRange } from '@slotted/angular/time-range-picker';
import { plainTime, toISOTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-confirm',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlStack, SlTimeRangePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>With Apply</label>
        <div
          slTimeRangePicker
          [defaultValue]="booking"
          [hourCycle]="24"
          [referenceTime]="now"
          (valueChange)="confirmed.set($event.value)"
        ></div>
        <span slFieldDescription>{{ describe(confirmed()) }}</span>
      </div>
      <div slField>
        <label slFieldLabel>Without Apply</label>
        <div
          slTimeRangePicker
          [confirm]="false"
          [defaultValue]="booking"
          [hourCycle]="24"
          [referenceTime]="now"
          (valueChange)="immediate.set($event.value)"
        ></div>
        <span slFieldDescription>{{ describe(immediate()) }}</span>
      </div>
    </div>
  `,
})
export class TimeRangePickerConfirm {
  protected readonly now = plainTime(8, 20);
  protected readonly booking = { start: plainTime(9), end: plainTime(11, 45) };
  protected readonly confirmed = signal<TimeRange | null>(this.booking);
  protected readonly immediate = signal<TimeRange | null>(this.booking);

  protected describe(range: TimeRange | null): string {
    if (range === null) return 'Nothing written.';

    const [start, end] = [range.start, range.end].map((time) =>
      time === null ? 'open' : toISOTime(time, 'minute'),
    );

    return `Written: ${start} to ${end}.`;
  }
}
