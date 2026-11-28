import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm } from '@slotted/angular/form';
import {
  SlResultState,
  SlResultStateContent,
  SlResultStateDescription,
  SlResultStateTitle,
} from '@slotted/angular/result-state';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import {
  SlWizard,
  SlWizardComplete,
  SlWizardForm,
  SlWizardStep,
  type WizardSubmit,
  type WizardValidate,
} from '@slotted/angular/wizard';

const wait = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

@Component({
  selector: 'app-wizard-validation',
  imports: [
    SlField,
    SlFieldLabel,
    SlForm,
    SlResultState,
    SlResultStateContent,
    SlResultStateDescription,
    SlResultStateTitle,
    SlStack,
    SlTextField,
    SlTextFieldInput,
    SlWizard,
    SlWizardComplete,
    SlWizardForm,
    SlWizardStep,
  ],
  template: `
    <div slWizard [messages]="{ progress: 'Supplier registration' }" [submitWizard]="register">
      <ng-template
        slWizardStep="contact"
        label="Contact"
        [validate]="validateContact"
        let-values
        let-errors="errors"
      >
        <form slForm slWizardForm [defaultErrors]="errors">
          <div slStack [gap]="6">
            <div slField required>
              <label slFieldLabel>Contact name</label>
              <div slTextField>
                <input slTextFieldInput name="contact" required [value]="read(values, 'contact')" />
              </div>
            </div>
            <div slField required>
              <label slFieldLabel>Contact email</label>
              <div slTextField>
                <input
                  slTextFieldInput
                  name="email"
                  required
                  type="email"
                  [value]="read(values, 'email')"
                />
              </div>
            </div>
          </div>
        </form>
      </ng-template>
      <ng-template slWizardStep="terms" label="Terms" let-values>
        <form slForm slWizardForm>
          <div slField required>
            <label slFieldLabel>Payment terms in days</label>
            <div slTextField>
              <input slTextFieldInput name="days" required [value]="read(values, 'days')" />
            </div>
          </div>
        </form>
      </ng-template>
      <ng-template slWizardComplete>
        <div slResultState status="success">
          <div slResultStateContent>
            <div slResultStateTitle>Supplier registered</div>
            <p slResultStateDescription>The onboarding pack is on its way to the contact email.</p>
          </div>
        </div>
      </ng-template>
    </div>
  `,
})
export class WizardValidationExample {
  protected read(values: Readonly<Record<string, unknown>>, name: string): string {
    const answer = values[name];

    return typeof answer === 'string' ? answer : '';
  }

  protected readonly register: WizardSubmit = async () => {
    await wait(600);
  };

  protected readonly validateContact: WizardValidate = async (values, { signal }) => {
    await wait(700);

    if (signal.aborted) return undefined;

    return values['email'] === 'ap@globex.example'
      ? { email: 'This supplier is already registered.' }
      : undefined;
  };
}
