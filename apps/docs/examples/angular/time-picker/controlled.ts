import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { plainTime, toISOTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-controlled',
  imports: [SlButton, SlField, SlFieldDescription, SlFieldLabel, SlInline, SlStack, SlTimePicker],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Pickup time</label>
        <div
          slTimePicker
          clearable
          [referenceTime]="now"
          [value]="pickup()"
          (valueChange)="pickup.set($event.value)"
        ></div>
        <span slFieldDescription>{{ summary() }}</span>
      </div>
      <div slInline [gap]="2">
        <button
          slButton
          size="sm"
          tone="secondary"
          variant="outline"
          type="button"
          (click)="pickup.set(morning)"
        >
          Morning wave
        </button>
        <button
          slButton
          size="sm"
          tone="secondary"
          variant="outline"
          type="button"
          (click)="pickup.set(afternoon)"
        >
          Afternoon wave
        </button>
        <button
          slButton
          size="sm"
          tone="secondary"
          variant="ghost"
          type="button"
          (click)="pickup.set(null)"
        >
          No pickup
        </button>
      </div>
    </div>
  `,
})
export class TimePickerControlled {
  protected readonly now = plainTime(10, 20);
  protected readonly morning = plainTime(8);
  protected readonly afternoon = plainTime(16);
  protected readonly pickup = signal<PlainTime | null>(plainTime(14, 30));
  protected readonly summary = computed(() => {
    const time = this.pickup();
    return time === null
      ? 'No pickup scheduled.'
      : `Driver booked for ${toISOTime(time, 'minute')}.`;
  });
}
