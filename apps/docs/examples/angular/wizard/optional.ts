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
  type WizardValue,
} from '@slotted/angular/wizard';

const wait = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const FILLED: WizardValue = {
  company: { legalName: 'Northwind Traders', taxId: 'US 91-2345678' },
  contact: { contact: 'Dana Whitfield', email: 'dana.whitfield@northwindtraders.com' },
  terms: { days: '30' },
};

@Component({
  selector: 'app-wizard-optional',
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
    <div
      slWizard
      defaultStep="invite"
      [defaultValue]="filled"
      [messages]="{ progress: 'Supplier registration' }"
      [submitWizard]="register"
    >
      <ng-template
        slWizardStep="company"
        label="Company"
        description="The business that invoices Northwind Traders."
        let-values
      >
        <form slForm slWizardForm>
          <div slStack [gap]="6">
            <div slField required>
              <label slFieldLabel>Legal name</label>
              <div slTextField>
                <input
                  slTextFieldInput
                  name="legalName"
                  required
                  [value]="read(values, 'legalName')"
                />
              </div>
            </div>
            <div slField required>
              <label slFieldLabel>Tax number</label>
              <div slTextField>
                <input slTextFieldInput name="taxId" required [value]="read(values, 'taxId')" />
              </div>
            </div>
          </div>
        </form>
      </ng-template>
      <ng-template
        slWizardStep="invite"
        label="Invite buyers"
        description="Colleagues who can place purchase orders."
        optional
        let-values
      >
        <form slForm slWizardForm>
          <div slField>
            <label slFieldLabel>Buyer emails, separated by commas</label>
            <div slTextField>
              <input slTextFieldInput name="emails" [value]="read(values, 'emails')" />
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
export class WizardOptionalExample {
  protected readonly filled: WizardValue = FILLED;

  protected read(values: Readonly<Record<string, unknown>>, name: string): string {
    const answer = values[name];

    return typeof answer === 'string' ? answer : '';
  }

  protected readonly register: WizardSubmit = async () => {
    await wait(600);
  };
}
