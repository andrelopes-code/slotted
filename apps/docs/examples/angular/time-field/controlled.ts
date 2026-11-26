import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeField } from '@slotted/angular/time-field';
import { SlText } from '@slotted/angular/typography';

interface Time {
  hour: number;
  minute: number;
  second: number;
}

@Component({
  selector: 'app-time-field-controlled',
  imports: [SlButton, SlField, SlFieldLabel, SlInline, SlStack, SlText, SlTimeField],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Pickup time</label>
        <div slTimeField [value]="time()" (valueChange)="time.set($event.value)"></div>
      </div>
      <div slInline [gap]="3" align="center">
        <button slButton tone="secondary" variant="outline" (click)="setOpening()">
          Opening time
        </button>
        <button slButton tone="secondary" variant="outline" (click)="time.set(null)">Clear</button>
      </div>
      <p slText size="sm" tone="muted">
        {{ label(time()) }}
      </p>
    </div>
  `,
})
export class TimeFieldControlled {
  protected readonly time = signal<Time | null>({ hour: 14, minute: 30, second: 0 });

  protected setOpening() {
    this.time.set({ hour: 9, minute: 0, second: 0 });
  }

  protected label(time: Time | null) {
    if (time === null) return 'No pickup time set.';

    const pad = (part: number) => String(part).padStart(2, '0');

    return `Pickup at ${pad(time.hour)}:${pad(time.minute)}.`;
  }
}
