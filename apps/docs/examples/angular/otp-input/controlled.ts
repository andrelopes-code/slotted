import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-otp-input-controlled',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlInline,
    SlOtpInput,
    SlOtpInputControl,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Delivery code</label>
        <div slOtpInput [groups]="[3, 3]">
          <input
            slOtpInputControl
            [value]="code()"
            (valueChange)="edit($event.value)"
            (complete)="completed.set($event)"
          />
        </div>
      </div>
      <div slInline [gap]="3">
        <button slButton variant="ghost" (click)="code.set('482915')">Fill 482915</button>
        <button slButton variant="ghost" (click)="clear()">Clear</button>
      </div>
      <p slText size="sm" tone="muted">
        @if (completed() === '') {
          {{ code().length }} of 6 digits entered.
        } @else {
          Complete: {{ completed() }}.
        }
      </p>
    </div>
  `,
})
export class OtpInputControlled {
  readonly code = signal('');
  readonly completed = signal('');

  edit(next: string): void {
    this.code.set(next);
    this.completed.set('');
  }

  clear(): void {
    this.code.set('');
    this.completed.set('');
  }
}
