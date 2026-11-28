import { Component, computed, signal } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm } from '@slotted/angular/form';
import { SlRadio, SlRadioGroup } from '@slotted/angular/radio-group';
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

@Component({
  selector: 'app-wizard-branching',
  imports: [
    SlField,
    SlFieldLabel,
    SlForm,
    SlRadio,
    SlRadioGroup,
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
      [messages]="{ progress: 'Supplier registration' }"
      [(value)]="value"
      [submitWizard]="register"
    >
      <ng-template slWizardStep="supplier" label="Supplier" let-values>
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
            <div
              slRadioGroup
              aria-label="Supplier location"
              name="origin"
              [defaultValue]="read(values, 'origin') || 'domestic'"
            >
              <label slRadio value="domestic">Domestic</label>
              <label slRadio value="overseas">Overseas</label>
            </div>
          </div>
        </form>
      </ng-template>
      @if (overseas()) {
        <ng-template slWizardStep="customs" label="Customs" let-values>
          <form slForm slWizardForm>
            <div slField required>
              <label slFieldLabel>Customs broker</label>
              <div slTextField>
                <input slTextFieldInput name="broker" required [value]="read(values, 'broker')" />
              </div>
            </div>
          </form>
        </ng-template>
      }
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
export class WizardBranchingExample {
  protected readonly value = signal<WizardValue | undefined>(undefined);
  protected readonly overseas = computed(
    () => this.value()?.['supplier']?.['origin'] === 'overseas',
  );

  protected read(values: Readonly<Record<string, unknown>>, name: string): string {
    const answer = values[name];

    return typeof answer === 'string' ? answer : '';
  }

  protected readonly register: WizardSubmit = async () => {
    await wait(600);
  };
}
