import { Field, FieldLabel } from '@slotted/react/field';
import { OtpInput, OtpInputDefaultsProvider } from '@slotted/react/otp-input';
import { Stack } from '@slotted/react/stack';

export default function OtpInputDefaults() {
  return (
    <OtpInputDefaultsProvider attached length={4} variant="subtle">
      <Stack gap={5}>
        <Field>
          <FieldLabel>Dock PIN</FieldLabel>
          <OtpInput />
        </Field>
        <Field>
          <FieldLabel>Pallet seal code</FieldLabel>
          <OtpInput attached={false} length={6} />
        </Field>
      </Stack>
    </OtpInputDefaultsProvider>
  );
}
