import { useEffect, useState } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { OtpInput } from '@slotted/react/otp-input';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const CODE = '482915';

export default function OtpInputComposition() {
  const [error, setError] = useState('');
  const [verified, setVerified] = useState(false);
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const verify = (code: string) => {
    const valid = code === CODE;
    setVerified(valid);
    setError(valid ? '' : 'That code is not valid. Check the SMS and try again.');
  };

  const resend = () => {
    setSeconds(30);
    setError('');
  };

  return (
    <Stack gap={4}>
      <Field invalid={error !== '' ? true : undefined} required size="lg">
        <FieldLabel>Verification code</FieldLabel>
        <OtpInput groups={[3, 3]} onComplete={verify} onValueChange={() => setError('')} />
        <FieldDescription>
          Sent to +1 206 •••-4821. In this example the code is 482915.
        </FieldDescription>
        <FieldError live="polite" reserve>
          {error}
        </FieldError>
      </Field>
      <Inline align="center" gap={3}>
        <Button disabled={seconds > 0} onClick={resend} variant="ghost">
          {seconds > 0 ? `Resend in 0:${String(seconds).padStart(2, '0')}` : 'Resend code'}
        </Button>
        {verified && (
          <Text role="status" size="sm" tone="muted">
            Phone number confirmed.
          </Text>
        )}
      </Inline>
    </Stack>
  );
}
