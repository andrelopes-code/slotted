import { Field, FieldLabel } from '@slotted/react/field';
import { Glyph, Icon } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';
import { TimeField } from '@slotted/react/time-field';

export default function TimeFieldAdornments() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Dock opens</FieldLabel>
        <TimeField
          defaultValue={{ hour: 6, minute: 0, second: 0 }}
          start={
            <Icon>
              <Glyph name="clock" />
            </Icon>
          }
        />
      </Field>
      <Field>
        <FieldLabel>Order cutoff</FieldLabel>
        <TimeField defaultValue={{ hour: 17, minute: 0, second: 0 }} end="CET" />
      </Field>
      <Field>
        <FieldLabel>Last pickup</FieldLabel>
        <TimeField
          defaultValue={{ hour: 18, minute: 30, second: 0 }}
          end="CET"
          start={
            <Icon>
              <Glyph name="clock" />
            </Icon>
          }
        />
      </Field>
    </Stack>
  );
}
