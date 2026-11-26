import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlDateField } from '@slotted/angular/date-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-date-field-form',
  imports: [SlButton, SlDateField, SlField, SlFieldLabel, SlInline, SlStack, SlText],
  template: `
    <form (submit)="submit($event)">
      <div slStack [gap]="4">
        <div slField>
          <label slFieldLabel>Invoice due date</label>
          <div slDateField locale="en-US" name="due-date"></div>
        </div>
        <div slInline [gap]="3" align="center">
          <button slButton type="submit">Save invoice</button>
          @if (sent(); as value) {
            <span slText size="sm" tone="muted">Sent {{ value }}</span>
          }
        </div>
      </div>
    </form>
  `,
})
export class DateFieldForm {
  protected readonly sent = signal<string | null>(null);

  protected submit(event: SubmitEvent): void {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    this.sent.set(`due-date=${String(data.get('due-date'))}`);
  }
}
