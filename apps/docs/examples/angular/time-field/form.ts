import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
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
  selector: 'app-time-field-form',
  imports: [
    ReactiveFormsModule,
    SlButton,
    SlField,
    SlFieldLabel,
    SlInline,
    SlStack,
    SlText,
    SlTimeField,
  ],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit($event)">
      <div slStack [gap]="4">
        <div slField>
          <label slFieldLabel>Store opens</label>
          <div slTimeField formControlName="opens" name="opens"></div>
        </div>
        <div slField>
          <label slFieldLabel>Store closes</label>
          <div slTimeField formControlName="closes" name="closes"></div>
        </div>
        <div slInline [gap]="3" align="center">
          <button slButton type="submit">Save hours</button>
          @if (posted(); as entries) {
            <span slText size="sm" tone="muted">Posted {{ entries }}</span>
          }
        </div>
      </div>
    </form>
  `,
})
export class TimeFieldForm {
  protected readonly form = new FormGroup({
    opens: new FormControl<Time | null>({ hour: 9, minute: 0, second: 0 }),
    closes: new FormControl<Time | null>({ hour: 18, minute: 0, second: 0 }),
  });
  protected readonly posted = signal<string | null>(null);

  protected submit(event: Event) {
    const entries = [...new FormData(event.target as HTMLFormElement)];
    this.posted.set(entries.map(([name, value]) => `${name}=${String(value)}`).join(', '));
  }
}
