import { Checkbox } from '@slotted/react/checkbox';
import { FieldGroup, FieldGroupContent, FieldGroupLegend } from '@slotted/react/field-group';
import { Stack } from '@slotted/react/stack';

export default function FieldGroupNecessity() {
  return (
    <Stack gap={6}>
      <FieldGroup required>
        <FieldGroupLegend>Carriers, mark</FieldGroupLegend>
        <FieldGroupContent>
          <Stack gap={2}>
            <Checkbox defaultChecked>Northwind Freight</Checkbox>
            <Checkbox>Harbor Express</Checkbox>
          </Stack>
        </FieldGroupContent>
      </FieldGroup>

      <FieldGroup necessity="optional">
        <FieldGroupLegend>Packaging, optional</FieldGroupLegend>
        <FieldGroupContent>
          <Stack gap={2}>
            <Checkbox>Gift-wrap the order</Checkbox>
            <Checkbox>Include a packing slip</Checkbox>
          </Stack>
        </FieldGroupContent>
      </FieldGroup>

      <FieldGroup necessity="words" required>
        <FieldGroupLegend>Customs forms, words</FieldGroupLegend>
        <FieldGroupContent>
          <Stack gap={2}>
            <Checkbox defaultChecked>Commercial invoice</Checkbox>
            <Checkbox>Certificate of origin</Checkbox>
          </Stack>
        </FieldGroupContent>
      </FieldGroup>

      <FieldGroup necessity="none" required>
        <FieldGroupLegend>Notifications, none</FieldGroupLegend>
        <FieldGroupContent>
          <Stack gap={2}>
            <Checkbox defaultChecked>Email</Checkbox>
            <Checkbox>Text message</Checkbox>
          </Stack>
        </FieldGroupContent>
      </FieldGroup>
    </Stack>
  );
}
