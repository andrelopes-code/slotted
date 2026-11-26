import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-otp-input-forms',
  imports: [
    SlButton,
    SlField,
    SlFieldDescription,
    SlFieldLabel,
    SlInline,
    SlOtpInput,
    SlOtpInputControl,
    SlStack,
    SlText,
  ],
  template: `
    <form (reset)="sent.set('')" (submit)="submit($event)">
      <div slStack [gap]="4">
        <div slField>
          <label slFieldLabel>Verification code</label>
          <div slOtpInput [groups]="[3, 3]">
            <input slOtpInputControl autoSubmit name="code" webOtp />
          </div>
          <span slFieldDescription>The form submits when the sixth digit is typed.</span>
        </div>
        <div slInline [gap]="3" align="center">
          <button slButton type="submit">Verify</button>
          <button slButton type="reset" variant="ghost">Clear</button>
          <p slText size="sm" tone="muted">
            {{ sent() === '' ? 'Nothing sent.' : 'code=' + sent() }}
          </p>
        </div>
      </div>
    </form>
  `,
})
export class OtpInputForms {
  readonly sent = signal('');

  submit(event: Event): void {
    event.preventDefault();
    this.sent.set(String(new FormData(event.target as HTMLFormElement).get('code')));
  }
}
