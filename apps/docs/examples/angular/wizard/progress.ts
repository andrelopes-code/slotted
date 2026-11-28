import { Component, signal } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm } from '@slotted/angular/form';
import { SlRadio, SlRadioGroup } from '@slotted/angular/radio-group';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import {
  SlWizard,
  SlWizardForm,
  SlWizardStep,
  type WizardProgress,
  type WizardValue,
} from '@slotted/angular/wizard';

const FILLED: WizardValue = {
  company: { legalName: 'Northwind Traders', taxId: 'US 91-2345678' },
  contact: { contact: 'Dana Whitfield', email: 'dana.whitfield@northwindtraders.com' },
  terms: { days: '30' },
};

const PROGRESS: readonly WizardProgress[] = ['start', 'top', 'none'];

@Component({
  selector: 'app-wizard-progress',
  imports: [
    SlField,
    SlFieldLabel,
    SlForm,
    SlRadio,
    SlRadioGroup,
    SlStack,
    SlTextField,
    SlTextFieldInput,
    SlWizard,
    SlWizardForm,
    SlWizardStep,
  ],
  template: `
    <div slStack [gap]="6">
      <div
        slRadioGroup
        aria-label="Progress placement"
        [value]="progress()"
        (valueChange)="pick($event.value)"
      >
        <label slRadio value="start">Beside the step</label>
        <label slRadio value="top">Above the step</label>
        <label slRadio value="none">Not shown</label>
      </div>

      <div
        slWizard
        defaultStep="contact"
        [defaultValue]="filled"
        [messages]="{ progress: 'Supplier registration' }"
        [progress]="progress()"
      >
        <ng-template slWizardStep="company" label="Company" let-values>
          <form slForm slWizardForm>
            <div slField>
              <label slFieldLabel>Legal name</label>
              <div slTextField>
                <input slTextFieldInput name="legalName" [value]="read(values, 'legalName')" />
              </div>
            </div>
          </form>
        </ng-template>
        <ng-template slWizardStep="contact" label="Contact" let-values>
          <form slForm slWizardForm>
            <div slField>
              <label slFieldLabel>Contact email</label>
              <div slTextField>
                <input slTextFieldInput name="email" [value]="read(values, 'email')" />
              </div>
            </div>
          </form>
        </ng-template>
        <ng-template slWizardStep="terms" label="Terms" let-values>
          <form slForm slWizardForm>
            <div slField>
              <label slFieldLabel>Payment terms in days</label>
              <div slTextField>
                <input slTextFieldInput name="days" [value]="read(values, 'days')" />
              </div>
            </div>
          </form>
        </ng-template>
      </div>
    </div>
  `,
})
export class WizardProgressExample {
  protected readonly progress = signal<WizardProgress>('start');
  protected readonly filled: WizardValue = FILLED;

  protected pick(value: string | undefined): void {
    const next = PROGRESS.find((item) => item === value);

    if (next !== undefined) this.progress.set(next);
  }

  protected read(values: Readonly<Record<string, unknown>>, name: string): string {
    const answer = values[name];

    return typeof answer === 'string' ? answer : '';
  }
}
