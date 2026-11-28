import { useState } from 'react';

import { Field, FieldLabel } from '@slotted/react/field';
import { Radio, RadioGroup } from '@slotted/react/radio-group';
import {
  ResultState,
  ResultStateContent,
  ResultStateDescription,
  ResultStateTitle,
} from '@slotted/react/result-state';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import {
  useWizardStep,
  Wizard,
  WizardComplete,
  WizardStep,
  type WizardValue,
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

function Origin() {
  const step = useWizardStep();
  const shown = step?.values['origin'];

  return (
    <Stack gap={6}>
      <Answer label="Legal name" name="legalName" required />
      <RadioGroup
        aria-label="Supplier location"
        defaultValue={typeof shown === 'string' ? shown : 'domestic'}
        name="origin"
      >
        <Radio value="domestic">Domestic</Radio>
        <Radio value="overseas">Overseas</Radio>
      </RadioGroup>
    </Stack>
  );
}

export default function WizardBranchingExample() {
  const [value, setValue] = useState<WizardValue>({});
  const overseas = value['supplier']?.['origin'] === 'overseas';

  return (
    <Wizard
      messages={{ progress: 'Supplier registration' }}
      onSubmit={register}
      onValueChange={setValue}
      value={value}
    >
      <WizardStep label="Supplier" name="supplier">
        <Origin />
      </WizardStep>
      {overseas ? (
        <WizardStep label="Customs" name="customs">
          <Answer label="Customs broker" name="broker" required />
        </WizardStep>
      ) : null}
      <WizardStep label="Terms" name="terms">
        <Answer label="Payment terms in days" name="days" required />
      </WizardStep>
      <Done />
    </Wizard>
  );
}
