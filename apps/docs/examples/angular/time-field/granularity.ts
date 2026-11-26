import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeField } from '@slotted/angular/time-field';

@Component({
  selector: 'app-time-field-granularity',
  imports: [SlField, SlFieldLabel, SlStack, SlTimeField],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Shift starts, to the hour</label>
        <div slTimeField granularity="hour" [defaultValue]="scan"></div>
      </div>
      <div slField>
        <label slFieldLabel>Dock appointment, to the minute</label>
        <div slTimeField granularity="minute" [defaultValue]="scan"></div>
      </div>
      <div slField>
        <label slFieldLabel>Scan timestamp, to the second</label>
        <div slTimeField granularity="second" [defaultValue]="scan"></div>
      </div>
    </div>
  `,
})
export class TimeFieldGranularity {
  protected readonly scan = { hour: 14, minute: 30, second: 15 };
}
