import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormActions } from '@slotted/angular/form';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-form-submit',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlForm,
    SlFormActions,
    SlText,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <form slForm (formSubmit)="submit($event)">
      <div slField>
        <label slFieldLabel>Purchase order number</label>
        <div slTextField>
          <input slTextFieldInput defaultValue="PO-2041" name="reference" required />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Supplier</label>
        <div slTextField>
          <input slTextFieldInput defaultValue="Meridian Packaging" name="supplier" required />
        </div>
      </div>
      <div slFormActions>
        <button slButton [loading]="sending()" type="submit">Send to supplier</button>
      </div>
      @if (sent()) {
        <p slText size="sm" tone="muted">Sent to Meridian Packaging.</p>
      }
    </form>
  `,
})
export class FormSubmit {
  protected readonly sending = signal(false);
  protected readonly sent = signal(false);

  protected submit(request: {
    values: Record<string, unknown>;
    pending: (work: Promise<Record<string, string> | undefined>) => void;
  }) {
    request.pending(this.send(request.values));
  }

  private async send(values: Record<string, unknown>) {
    this.sending.set(true);
    this.sent.set(false);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    this.sending.set(false);
    if (values['reference'] === 'PO-2041') {
      return { reference: 'PO-2041 already exists. Use the next number.' };
    }
    this.sent.set(true);
    return undefined;
  }
}
