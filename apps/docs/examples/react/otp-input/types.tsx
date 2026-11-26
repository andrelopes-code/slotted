import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { OtpInput } from '@slotted/react/otp-input';
import { Stack } from '@slotted/react/stack';

const HINT = 'Letters and digits only. The printed G- prefix is dropped.';

export default function OtpInputTypes() {
  const [hint, setHint] = useState(HINT);

  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Backup code</FieldLabel>
        <OtpInput length={8} type="alphanumeric" />
      </Field>
      <Field>
        <FieldLabel>Scanner pairing code</FieldLabel>
        <OtpInput pattern={/[0-9a-f]/i} />
        <FieldDescription>Hexadecimal characters only.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Printed backup code</FieldLabel>
        <OtpInput
          length={8}
          onRejected={(text) => setHint(`“${text}” is not part of the code.`)}
          transform={(text) => text.replace(/^G-/i, '').toUpperCase()}
          type="alphanumeric"
        />
        <FieldDescription>{hint}</FieldDescription>
      </Field>
    </Stack>
  );
}
