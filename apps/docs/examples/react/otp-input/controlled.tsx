import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { OtpInput } from '@slotted/react/otp-input';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function OtpInputControlled() {
  const [code, setCode] = useState('');
  const [completed, setCompleted] = useState('');

  const fill = () => {
    setCode('482915');
  };

  const clear = () => {
    setCode('');
    setCompleted('');
  };

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Delivery code</FieldLabel>
        <OtpInput
          groups={[3, 3]}
          onComplete={setCompleted}
          onValueChange={(next) => {
            setCode(next);
            setCompleted('');
          }}
          value={code}
        />
      </Field>
      <Inline gap={3}>
        <Button onClick={fill} variant="ghost">
          Fill 482915
        </Button>
        <Button onClick={clear} variant="ghost">
          Clear
        </Button>
      </Inline>
      <Text size="sm" tone="muted">
        {completed === '' ? `${code.length} of 6 digits entered.` : `Complete: ${completed}.`}
      </Text>
    </Stack>
  );
}
