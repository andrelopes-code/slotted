import { Field, FieldLabel } from '@slotted/react/field';
import {
  ResultState,
  ResultStateContent,
  ResultStateDescription,
  ResultStateTitle,
} from '@slotted/react/result-state';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import { Heading } from '@slotted/react/typography';
import {
  useWizardStep,
  Wizard,
  WizardComplete,
  WizardDefaultsProvider,
  WizardStep,
} from '@slotted/react/wizard';

const wait = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

async function register() {
  await wait(600);
}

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

export default function WizardDefaultsExample() {
  return (
    <Stack gap={4}>
      <Heading level={2} size="md">
        Supplier onboarding
      </Heading>

      <WizardDefaultsProvider level={3} linear={false} progress="top">
        <Wizard messages={{ progress: 'Supplier registration' }} onSubmit={register}>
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
      </WizardDefaultsProvider>
    </Stack>
  );
}
