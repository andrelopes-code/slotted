import { Component } from '@angular/core';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const at = (day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, 9, day), plainTime(hour, minute));

@Component({
  selector: 'app-datetime-range-picker-shortcuts',
  imports: [SlDateTimeRangePicker, SlField, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Dock booking</label>
      <div
        slDateTimeRangePicker
        [defaultValue]="booking"
        [durations]="durations"
        [hourCycle]="24"
        locale="en-US"
        [presets]="presets"
        [today]="today"
      ></div>
    </div>
  `,
})
export class DateTimeRangePickerShortcuts {
  protected readonly today = plainDate(2026, 9, 10);
  protected readonly booking = { start: at(14, 8), end: at(15, 8) };
  protected readonly durations = [43200, 86400, 259200, 604800];
  protected readonly presets = [
    { label: 'Weekend', value: { start: at(18, 18), end: at(20, 20) } },
    { label: 'Next 24 hours', value: () => ({ start: at(10, 12), end: at(11, 12) }) },
    { label: 'Next week', value: { start: at(21, 9), end: at(25, 17) } },
  ];
}
