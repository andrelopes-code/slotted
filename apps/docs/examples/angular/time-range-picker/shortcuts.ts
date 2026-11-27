import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-shortcuts',
  imports: [SlField, SlFieldLabel, SlStack, SlTimeRangePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Dock appointment</label>
        <div
          slTimeRangePicker
          [defaultValue]="booking"
          [hourCycle]="24"
          [presets]="presets"
          [referenceTime]="now"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Cycle count slot</label>
        <div
          slTimeRangePicker
          [defaultValue]="booking"
          [durations]="durations"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
      </div>
    </div>
  `,
})
export class TimeRangePickerShortcuts {
  protected readonly now = plainTime(8, 20);
  protected readonly booking = { start: plainTime(9), end: plainTime(11, 45) };
  protected readonly durations = [1800, 3600, 14400];
  protected readonly presets = [
    { label: 'Morning', value: { start: plainTime(8), end: plainTime(12) } },
    { label: 'Afternoon', value: { start: plainTime(13), end: plainTime(18) } },
    { label: 'Full day', value: { start: plainTime(8), end: plainTime(18) } },
  ];
}
