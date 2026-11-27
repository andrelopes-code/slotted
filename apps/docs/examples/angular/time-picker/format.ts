import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-format',
  imports: [SlField, SlFieldLabel, SlStack, SlTimePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Dock opens</label>
        <div
          slTimePicker
          granularity="hour"
          [defaultValue]="dockOpens"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Truck arrival</label>
        <div slTimePicker [defaultValue]="arrival" [hourCycle]="12" [referenceTime]="now"></div>
      </div>
      <div slField>
        <label slFieldLabel>Scanner timestamp</label>
        <div
          slTimePicker
          granularity="second"
          [defaultValue]="scan"
          [hourCycle]="24"
          [referenceTime]="now"
          [step]="5"
        ></div>
      </div>
    </div>
  `,
})
export class TimePickerFormat {
  protected readonly now = plainTime(10, 20);
  protected readonly dockOpens = plainTime(6);
  protected readonly arrival = plainTime(14, 30);
  protected readonly scan = plainTime(14, 30, 15);
}
