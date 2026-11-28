import { Component, computed, signal } from '@angular/core';
import {
  SlDescriptionList,
  SlDescriptionListAction,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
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
  SlWizardEdit,
  SlWizardForm,
  SlWizardStep,
  type WizardFailure,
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

const ROWS = [
  ['company', 'Legal name', 'legalName'],
  ['contact', 'Contact email', 'email'],
  ['terms', 'Payment terms in days', 'days'],
] as const;

@Component({
  selector: 'app-wizard-review',
  imports: [
    SlDescriptionList,
    SlDescriptionListAction,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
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
    SlWizardEdit,
    SlWizardForm,
    SlWizardStep,
  ],
  template: `
    <div
      slWizard
      defaultStep="review"
      [messages]="{ progress: 'Supplier registration' }"
      [(value)]="value"
      [submitWizard]="submit"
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
      <ng-template slWizardStep="contact" label="Contact" let-values>
        <form slForm slWizardForm>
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
      <ng-template
        slWizardStep="review"
        label="Review"
        description="Check the answers before registering."
      >
        <form slForm slWizardForm>
          <div slDescriptionList>
            @for (row of rows(); track row.step) {
              <div slDescriptionListItem>
                <dt slDescriptionListTerm>{{ row.term }}</dt>
                <dd slDescriptionListDescription>{{ row.answer }}</dd>
                <dd slDescriptionListAction><button [slWizardEdit]="row.step"></button></dd>
              </div>
            }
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
export class WizardReviewExample {
  protected readonly value = signal<WizardValue | undefined>(FILLED);
  protected readonly rows = computed(() =>
    ROWS.map(([step, term, name]) => ({
      answer: String(this.value()?.[step]?.[name] ?? ''),
      step,
      term,
    })),
  );

  private tries = 0;

  protected read(values: Readonly<Record<string, unknown>>, name: string): string {
    const answer = values[name];

    return typeof answer === 'string' ? answer : '';
  }

  protected readonly submit: WizardSubmit = async (): Promise<WizardFailure | undefined> => {
    await wait(800);
    this.tries += 1;

    if (this.tries > 1) return undefined;

    return {
      errors: { email: 'This address bounced.' },
      message: 'The mail server rejected the contact email.',
      step: 'contact',
    };
  };
}
