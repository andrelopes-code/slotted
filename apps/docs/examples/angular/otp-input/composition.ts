import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const CODE = '482915';

@Component({
  selector: 'app-otp-input-composition',
  imports: [
    SlButton,
    SlField,
    SlFieldDescription,
    SlFieldError,
    SlFieldLabel,
    SlInline,
    SlOtpInput,
    SlOtpInputControl,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField required size="lg" [invalid]="error() !== '' ? true : undefined">
        <label slFieldLabel>Verification code</label>
        <div slOtpInput [groups]="[3, 3]">
          <input slOtpInputControl (complete)="verify($event)" (valueChange)="error.set('')" />
        </div>
        <span slFieldDescription>
          Sent to +1 206 •••-4821. In this example the code is 482915.
        </span>
        <span slFieldError live="polite" reserve>{{ error() }}</span>
      </div>
      <div slInline [gap]="3" align="center">
        <button slButton variant="ghost" [disabled]="seconds() > 0" (click)="resend()">
          {{ seconds() > 0 ? 'Resend in 0:' + pad(seconds()) : 'Resend code' }}
        </button>
        @if (verified()) {
          <p slText role="status" size="sm" tone="muted">Phone number confirmed.</p>
        }
      </div>
    </div>
  `,
})
export class OtpInputComposition {
  readonly error = signal('');
  readonly verified = signal(false);
  readonly seconds = signal(30);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const timer = setInterval(() => this.seconds.update((left) => Math.max(0, left - 1)), 1000);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  verify(code: string): void {
    const valid = code === CODE;
    this.verified.set(valid);
    this.error.set(valid ? '' : 'That code is not valid. Check the SMS and try again.');
  }

  resend(): void {
    this.seconds.set(30);
    this.error.set('');
  }

  pad(value: number): string {
    return String(value).padStart(2, '0');
  }
}
