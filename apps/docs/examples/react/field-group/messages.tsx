import { Checkbox } from '@slotted/react/checkbox';
import {
  FieldGroup,
  FieldGroupContent,
  FieldGroupDescription,
  FieldGroupError,
  FieldGroupLegend,
} from '@slotted/react/field-group';
import { Stack } from '@slotted/react/stack';

export default function FieldGroupMessages() {
  return (
    <Stack gap={6}>
      <FieldGroup invalid required>
        <FieldGroupLegend>Alert channels</FieldGroupLegend>
        <FieldGroupDescription>Where low-stock alerts are sent.</FieldGroupDescription>
        <FieldGroupError>Select at least one channel.</FieldGroupError>
        <FieldGroupContent>
          <Stack gap={2}>
            <Checkbox>Email</Checkbox>
            <Checkbox>Text message</Checkbox>
          </Stack>
        </FieldGroupContent>
      </FieldGroup>

      <FieldGroup>
        <FieldGroupLegend>Reorder policy</FieldGroupLegend>
        <FieldGroupDescription tone="warning" mark="glyph">
          Changes apply to every warehouse at the next count.
        </FieldGroupDescription>
        <FieldGroupContent>
          <Stack gap={2}>
            <Checkbox defaultChecked>Reorder at the minimum level</Checkbox>
            <Checkbox>Reorder in full pallets</Checkbox>
          </Stack>
        </FieldGroupContent>
      </FieldGroup>
    </Stack>
  );
}
