import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-segmented-control-form',
  imports: [
    ReactiveFormsModule,
    SlButton,
    SlInline,
    SlSegment,
    SlSegmentedControl,
    SlStack,
    SlText,
  ],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <div slStack [gap]="4">
        <div
          slSegmentedControl
          aria-label="Shipping method"
          formControlName="shipping"
          name="shipping"
        >
          <label slSegment value="standard">Standard</label>
          <label slSegment value="express">Express</label>
          <label slSegment value="overnight">Overnight</label>
        </div>
        <div slInline [gap]="3" align="center">
          <button slButton type="submit">Place order</button>
          @if (submitted(); as shipping) {
            <span slText size="sm" tone="muted">Submitted shipping={{ shipping }}</span>
          }
        </div>
      </div>
    </form>
  `,
})
export class SegmentedControlForm {
  protected readonly form = new FormGroup({
    shipping: new FormControl('standard', { nonNullable: true }),
  });
  protected readonly submitted = signal<string | null>(null);

  protected submit() {
    this.submitted.set(this.form.getRawValue().shipping);
  }
}
