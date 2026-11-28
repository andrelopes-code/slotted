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
  type StepValues,
  useWizardStep,
  Wizard,
  WizardComplete,
  WizardStep,
  type WizardValidateContext,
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

async function validateContact(values: StepValues, { signal }: WizardValidateContext) {
  await wait(700);

  if (signal.aborted) return undefined;

  return values['email'] === 'ap@globex.example'
    ? { email: 'This supplier is already registered.' }
    : undefined;
}

export default function WizardValidationExample() {
  return (
    <Wizard messages={{ progress: 'Supplier registration' }} onSubmit={register}>
      <WizardStep label="Contact" name="contact" validate={validateContact}>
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
