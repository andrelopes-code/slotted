import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlDateTimeField } from '@slotted/angular/datetime-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-form',
  imports: [SlButton, SlDateTimeField, SlField, SlFieldLabel, SlInline, SlStack, SlText],
  template: `
    <form (submit)="submit($event)">
      <div slStack [gap]="4">
        <div slField>
          <label slFieldLabel>Pickup slot</label>
          <div
            slDateTimeField
            [clearable]="true"
            [defaultValue]="slot"
            locale="en-US"
            name="pickup"
          ></div>
        </div>
        <div slInline align="center" [gap]="3">
          <button slButton type="submit">Book pickup</button>
          @if (sent(); as value) {
            <span slText size="sm" tone="muted">Sent {{ value }}</span>
          }
        </div>
      </div>
    </form>
  `,
})
export class DateTimeFieldForm {
  protected readonly slot = plainDateTime(plainDate(2026, 9, 30), plainTime(14, 30));
  protected readonly sent = signal<string | null>(null);

  protected submit(event: SubmitEvent): void {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    this.sent.set(`pickup=${String(data.get('pickup'))}`);
  }
}
