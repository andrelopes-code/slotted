import { createSnapshot, type WizardPersistence } from '@slotted/core/wizard';
import { Field, FieldLabel } from '@slotted/react/field';
import {
  ResultState,
  ResultStateContent,
  ResultStateDescription,
  ResultStateTitle,
} from '@slotted/react/result-state';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import { useWizardStep, Wizard, WizardComplete, WizardStep } from '@slotted/react/wizard';

const wait = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

async function register() {
  await wait(600);
}

const stored: WizardPersistence = {
  clear: () => undefined,
  load: async () => {
    await wait(1400);

    return createSnapshot({
      drafts: {},
      step: 'contact',
      value: { company: { legalName: 'Northwind Traders', taxId: 'US 91-2345678' } },
      version: 1,
    });
  },
  save: () => undefined,
};

interface AnswerProps {
  label: string;
  name: string;
  required?: boolean;
  type?: 'email' | 'text';
}

function Answer({ label, name, required = false, type = 'text' }: AnswerProps) {
  const step = useWizardStep();
  const shown = step?.values[name];

  return (
    <Field required={required}>
      <FieldLabel>{label}</FieldLabel>
      <TextField
        defaultValue={typeof shown === 'string' ? shown : ''}
        name={name}
        required={required}
        type={type}
      />
    </Field>
  );
}

function Done() {
  return (
    <WizardComplete>
      <ResultState status="success">
        <ResultStateContent>
          <ResultStateTitle>Supplier registered</ResultStateTitle>
          <ResultStateDescription>
            The onboarding pack is on its way to the contact email.
          </ResultStateDescription>
        </ResultStateContent>
      </ResultState>
    </WizardComplete>
  );
}

export default function WizardRestoreExample() {
  return (
    <Wizard
      messages={{ progress: 'Supplier registration' }}
      minDuration={600}
      onSubmit={register}
      persistence={stored}
      version={1}
    >
      <WizardStep
        description="The business that invoices Northwind Traders."
        label="Company"
        name="company"
      >
        <Stack gap={6}>
          <Answer label="Legal name" name="legalName" required />
          <Answer label="Tax number" name="taxId" required />
        </Stack>
      </WizardStep>
      <WizardStep label="Contact" name="contact">
        <Stack gap={6}>
          <Answer label="Contact name" name="contact" required />
          <Answer label="Contact email" name="email" required type="email" />
        </Stack>
      </WizardStep>
      <WizardStep label="Terms" name="terms">
        <Answer label="Payment terms in days" name="days" required />
      </WizardStep>
      <Done />
    </Wizard>
  );
}
