import { Component, signal } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeField } from '@slotted/angular/time-field';
import type { TimeFieldChangeRequest } from '@slotted/angular/time-field';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-time-field-midnight',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlStack, SlText, SlTimeField],
  template: `
    <div slStack [gap]="3">
      <div slField>
        <label slFieldLabel>Truck departs</label>
        <div
          slTimeField
          [hourCycle]="24"
          [referenceTime]="lateEvening"
          (valueChangeRequest)="save($event)"
        ></div>
        <span slFieldDescription>Press + and type 90m, then Enter.</span>
      </div>
      <p slText size="sm" tone="muted">
        {{ saved() === null ? 'Nothing committed yet.' : 'Committed ' + saved() + '.' }}
      </p>
    </div>
  `,
})
export class TimeFieldMidnight {
  protected readonly lateEvening = { hour: 23, minute: 0, second: 0 };
  protected readonly saved = signal<string | null>(null);

  protected save(request: TimeFieldChangeRequest) {
    this.saved.set(`${formatTime(request.value)}${request.crossesMidnight ? ', next day' : ''}`);
  }
}

function formatTime(time: { hour: number; minute: number } | null) {
  if (time === null) return 'no time';

  return `${String(time.hour).padStart(2, '0')}:${String(time.minute).padStart(2, '0')}`;
}
