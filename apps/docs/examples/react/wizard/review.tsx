import { useRef } from 'react';

import {
  DescriptionList,
  DescriptionListAction,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { Field, FieldLabel } from '@slotted/react/field';
import {
  ResultState,
  ResultStateContent,
  ResultStateDescription,
  ResultStateTitle,
} from '@slotted/react/result-state';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import {
  useWizard,
  useWizardStep,
  Wizard,
  WizardComplete,
  WizardEdit,
  type WizardFailure,
  WizardStep,
  type WizardValue,
} from '@slotted/react/wizard';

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

function Review() {
  const wizard = useWizard();

  return (
    <DescriptionList>
      {ROWS.map(([step, term, name]) => (
        <DescriptionListItem key={step}>
          <DescriptionListTerm>{term}</DescriptionListTerm>
          <DescriptionListDescription>
            {String(wizard.value[step]?.[name] ?? '')}
          </DescriptionListDescription>
          <DescriptionListAction>
            <WizardEdit step={step} />
          </DescriptionListAction>
        </DescriptionListItem>
      ))}
    </DescriptionList>
  );
}

export default function WizardReviewExample() {
  const tries = useRef(0);

  async function submit(): Promise<WizardFailure | undefined> {
    await wait(800);
    tries.current += 1;

    if (tries.current > 1) return undefined;

    return {
      errors: { email: 'This address bounced.' },
      message: 'The mail server rejected the contact email.',
      step: 'contact',
    };
  }

  return (
    <Wizard
      defaultStep="review"
      defaultValue={FILLED}
      messages={{ progress: 'Supplier registration' }}
      onSubmit={submit}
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
      <WizardStep description="Check the answers before registering." label="Review" name="review">
        <Review />
      </WizardStep>
      <Done />
    </Wizard>
  );
}
