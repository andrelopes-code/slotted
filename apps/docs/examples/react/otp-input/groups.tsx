import { Field, FieldLabel } from '@slotted/react/field';
import { OtpInput } from '@slotted/react/otp-input';
import { Stack } from '@slotted/react/stack';

export default function OtpInputGroups() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Verification code</FieldLabel>
        <OtpInput groups={[3, 3]} />
      </Field>
      <Field>
        <FieldLabel>Backup code</FieldLabel>
        <OtpInput attached groups={[4, 4]} length={8} type="alphanumeric" />
      </Field>
      <Field>
        <FieldLabel>Dock PIN</FieldLabel>
        <OtpInput attached length={4} />
      </Field>
    </Stack>
  );
}
