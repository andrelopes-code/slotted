import { useState, type SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { OtpInput } from '@slotted/react/otp-input';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function OtpInputForms() {
  const [sent, setSent] = useState('');

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(String(new FormData(event.currentTarget).get('code')));
  };

  return (
    <form onReset={() => setSent('')} onSubmit={submit}>
      <Stack gap={4}>
        <Field>
          <FieldLabel>Verification code</FieldLabel>
          <OtpInput autoSubmit groups={[3, 3]} name="code" webOtp />
          <FieldDescription>The form submits when the sixth digit is typed.</FieldDescription>
        </Field>
        <Inline align="center" gap={3}>
          <Button type="submit">Verify</Button>
          <Button type="reset" variant="ghost">
            Clear
          </Button>
          <Text size="sm" tone="muted">
            {sent === '' ? 'Nothing sent.' : `code=${sent}`}
          </Text>
        </Inline>
      </Stack>
    </form>
  );
}
