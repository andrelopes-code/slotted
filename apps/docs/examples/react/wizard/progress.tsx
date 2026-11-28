import { useState } from 'react';

import { Field, FieldLabel } from '@slotted/react/field';
import { Radio, RadioGroup } from '@slotted/react/radio-group';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import { Wizard, type WizardProgress, WizardStep, type WizardValue } from '@slotted/react/wizard';

const FILLED: WizardValue = {
  company: { legalName: 'Northwind Traders', taxId: 'US 91-2345678' },
  contact: { contact: 'Dana Whitfield', email: 'dana.whitfield@northwindtraders.com' },
  terms: { days: '30' },
};

const PROGRESS: readonly WizardProgress[] = ['start', 'top', 'none'];

export default function WizardProgressExample() {
  const [progress, setProgress] = useState<WizardProgress>('start');

  function handleChange(value: string) {
    const next = PROGRESS.find((item) => item === value);

    if (next !== undefined) setProgress(next);
  }

  return (
    <Stack gap={6}>
      <RadioGroup aria-label="Progress placement" onValueChange={handleChange} value={progress}>
        <Radio value="start">Beside the step</Radio>
        <Radio value="top">Above the step</Radio>
        <Radio value="none">Not shown</Radio>
      </RadioGroup>

      <Wizard
        defaultStep="contact"
        defaultValue={FILLED}
        messages={{ progress: 'Supplier registration' }}
        progress={progress}
      >
        <WizardStep label="Company" name="company">
          <Field>
            <FieldLabel>Legal name</FieldLabel>
            <TextField name="legalName" />
          </Field>
        </WizardStep>
        <WizardStep label="Contact" name="contact">
          <Field>
            <FieldLabel>Contact email</FieldLabel>
            <TextField name="email" />
          </Field>
        </WizardStep>
        <WizardStep label="Terms" name="terms">
          <Field>
            <FieldLabel>Payment terms in days</FieldLabel>
            <TextField name="days" />
          </Field>
        </WizardStep>
      </Wizard>
    </Stack>
  );
}
