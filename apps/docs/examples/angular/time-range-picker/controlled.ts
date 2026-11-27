import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import type { TimeRange, TimeRangePickerPosition } from '@slotted/angular/time-range-picker';
import { plainTime, toISOTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-controlled',
  imports: [
    SlButton,
    SlField,
    SlFieldDescription,
    SlFieldLabel,
    SlInline,
    SlStack,
    SlTimeRangePicker,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Dock appointment</label>
        <div
          slTimeRangePicker
          clearable
          [hourCycle]="24"
          [open]="open()"
          [position]="position()"
          [referenceTime]="now"
          [value]="run()"
          (openChange)="open.set($event.value)"
          (positionChange)="position.set($event.value)"
          (valueChange)="run.set($event.value)"
        ></div>
        <span slFieldDescription>{{ describe(run()) }} Editing the {{ position() }}.</span>
      </div>
      <div slInline [gap]="2">
        <button
          slButton
          size="sm"
          tone="secondary"
          variant="outline"
          type="button"
          (click)="run.set(morning)"
        >
          Morning
        </button>
        <button
          slButton
          size="sm"
          tone="secondary"
          variant="outline"
          type="button"
          (click)="run.set(null)"
        >
          Clear
        </button>
        <button
          slButton
          size="sm"
          tone="secondary"
          variant="ghost"
          type="button"
          (click)="adjustEnd()"
        >
          Adjust the end
        </button>
      </div>
    </div>
  `,
})
export class TimeRangePickerControlled {
  protected readonly now = plainTime(8, 20);
  protected readonly morning = { start: plainTime(8), end: plainTime(12) };
  protected readonly run = signal<TimeRange | null>({
    start: plainTime(9),
    end: plainTime(11, 45),
  });
  protected readonly open = signal(false);
  protected readonly position = signal<TimeRangePickerPosition>('start');

  protected adjustEnd(): void {
    this.position.set('end');
    this.open.set(true);
  }

  protected describe(range: TimeRange | null): string {
    if (range === null) return 'No appointment.';

    const [start, end] = [range.start, range.end].map((time) =>
      time === null ? 'open' : toISOTime(time, 'minute'),
    );

    return `Booked ${start} to ${end}.`;
  }
}
