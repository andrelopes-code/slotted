import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeField } from '@slotted/react/time-field';

export default function TimeFieldLocale() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Brazil, pt-BR</FieldLabel>
        <TimeField defaultValue={{ hour: 14, minute: 30, second: 0 }} locale="pt-BR" />
      </Field>
      <Field>
        <FieldLabel>United States, en-US</FieldLabel>
        <TimeField defaultValue={{ hour: 14, minute: 30, second: 0 }} locale="en-US" />
      </Field>
      <Field>
        <FieldLabel>United States, en-US with hourCycle 24</FieldLabel>
        <TimeField
          defaultValue={{ hour: 14, minute: 30, second: 0 }}
          hourCycle={24}
          locale="en-US"
        />
      </Field>
      <Field>
        <FieldLabel>Japan, ja-JP with hourCycle 12</FieldLabel>
        <TimeField
          defaultValue={{ hour: 0, minute: 30, second: 0 }}
          hourCycle={12}
          locale="ja-JP"
        />
      </Field>
      <Field>
        <FieldLabel>Egypt, ar-EG</FieldLabel>
        <TimeField defaultValue={{ hour: 14, minute: 30, second: 0 }} locale="ar-EG" />
      </Field>
    </Stack>
  );
}
