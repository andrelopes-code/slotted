import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import { SlText } from '@slotted/angular/typography';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-form',
  imports: [SlButton, SlField, SlFieldLabel, SlInline, SlStack, SlText, SlTimeRangePicker],
  template: `
    <form (reset)="saved.set(null)" (submit)="submit($event)">
      <div slStack [gap]="5">
        <div slField required>
          <label slFieldLabel>Delivery window</label>
          <div
            slTimeRangePicker
            endName="to"
            startName="from"
            [defaultValue]="window"
            [hourCycle]="24"
            [referenceTime]="now"
          ></div>
        </div>
        <div slInline [gap]="3" align="center">
          <button slButton type="submit">Book window</button>
          <button slButton type="reset" tone="secondary" variant="outline">Reset</button>
          @if (saved(); as message) {
            <span slText size="sm" tone="muted">{{ message }}</span>
          }
        </div>
      </div>
    </form>
  `,
})
export class TimeRangePickerForm {
  protected readonly now = plainTime(8, 20);
  protected readonly window = { start: plainTime(9), end: plainTime(11, 45) };
  protected readonly saved = signal<string | null>(null);

  protected submit(event: Event): void {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    const [from, to] = [data.get('from'), data.get('to')];
    this.saved.set(
      typeof from === 'string' && typeof to === 'string' && from !== '' && to !== ''
        ? `Posted ${from} and ${to}.`
        : 'Choose a window.',
    );
  }
}
