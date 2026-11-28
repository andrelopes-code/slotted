import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm } from '@slotted/angular/form';
import { SlInline } from '@slotted/angular/inline';
import {
  SlResultState,
  SlResultStateContent,
  SlResultStateDescription,
  SlResultStateTitle,
} from '@slotted/angular/result-state';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlText } from '@slotted/angular/typography';
import {
  SlWizard,
  SlWizardComplete,
  SlWizardForm,
  SlWizardStep,
  type WizardSubmit,
} from '@slotted/angular/wizard';

const wait = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

@Component({
  selector: 'app-wizard-controlled',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlForm,
    SlInline,
    SlResultState,
    SlResultStateContent,
    SlResultStateDescription,
    SlResultStateTitle,
    SlStack,
    SlText,
    SlTextField,
    SlTextFieldInput,
    SlWizard,
    SlWizardComplete,
    SlWizardForm,
    SlWizardStep,
  ],
  template: `
    <div slStack [gap]="4">
      <div slInline align="center" [gap]="3">
        <span slText size="sm" tone="muted">{{ address() }}</span>
        <button slButton size="sm" variant="outline" (click)="link()">Open the terms link</button>
      </div>

      <div
        slWizard
        [messages]="{ progress: 'Supplier registration' }"
        [(progressOpen)]="open"
        [(step)]="step"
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
        <ng-template slWizardStep="contact" label="Contact" let-values>
          <form slForm slWizardForm>
            <div slStack [gap]="6">
              <div slField required>
                <label slFieldLabel>Contact name</label>
                <div slTextField>
                  <input
                    slTextFieldInput
                    name="contact"
                    required
                    [value]="read(values, 'contact')"
                  />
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
              <p slResultStateDescription>
                The onboarding pack is on its way to the contact email.
              </p>
            </div>
          </div>
        </ng-template>
      </div>
    </div>
  `,
})
export class WizardControlledExample {
  protected readonly step = signal<string | undefined>('company');
  protected readonly open = signal(false);
  protected readonly address = computed(() => `/suppliers/new/${this.step() ?? ''}`);

  protected link(): void {
    this.step.set('terms');
  }

  protected read(values: Readonly<Record<string, unknown>>, name: string): string {
    const answer = values[name];

    return typeof answer === 'string' ? answer : '';
  }

  protected readonly register: WizardSubmit = async () => {
    await wait(600);
  };
}
