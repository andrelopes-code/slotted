import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { SlText } from '@slotted/angular/typography';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-form',
  imports: [SlButton, SlField, SlFieldLabel, SlInline, SlStack, SlText, SlTimePicker],
  template: `
    <form (reset)="saved.set(null)" (submit)="submit($event)">
      <div slStack [gap]="5">
        <div slField required>
          <label slFieldLabel>Departure</label>
          <div slTimePicker name="departure" [defaultValue]="departure" [referenceTime]="now"></div>
        </div>
        <div slInline [gap]="3" align="center">
          <button slButton type="submit">Book departure</button>
          <button slButton type="reset" tone="secondary" variant="outline">Reset</button>
          @if (saved(); as message) {
            <span slText size="sm" tone="muted">{{ message }}</span>
          }
        </div>
      </div>
    </form>
  `,
})
export class TimePickerForm {
  protected readonly now = plainTime(10, 20);
  protected readonly departure = plainTime(14, 30);
  protected readonly saved = signal<string | null>(null);

  protected submit(event: Event): void {
    event.preventDefault();
    const value = new FormData(event.target as HTMLFormElement).get('departure');
    this.saved.set(
      typeof value === 'string' && value !== '' ? `Posted ${value}.` : 'Choose a departure.',
    );
  }
}
