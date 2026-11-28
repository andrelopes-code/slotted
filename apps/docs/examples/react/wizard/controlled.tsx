import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import {
  ResultState,
  ResultStateContent,
  ResultStateDescription,
  ResultStateTitle,
} from '@slotted/react/result-state';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import { Text } from '@slotted/react/typography';
import { useWizardStep, Wizard, WizardComplete, WizardStep } from '@slotted/react/wizard';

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

export default function WizardControlledExample() {
  const [step, setStep] = useState('company');
  const [open, setOpen] = useState(false);
  const address = `/suppliers/new/${step}`;

  function handleLink() {
    setStep('terms');
  }

  return (
    <Stack gap={4}>
      <Inline align="center" gap={3}>
        <Text size="sm" tone="muted">
          {address}
        </Text>
        <Button onClick={handleLink} size="sm" variant="outline">
          Open the terms link
        </Button>
      </Inline>

      <Wizard
        messages={{ progress: 'Supplier registration' }}
        onProgressOpenChange={setOpen}
        onStepChange={setStep}
        onSubmit={register}
        progressOpen={open}
        step={step}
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
    </Stack>
  );
}
