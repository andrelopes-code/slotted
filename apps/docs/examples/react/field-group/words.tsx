import { Checkbox } from '@slotted/react/checkbox';
import { FieldGroup, FieldGroupContent, FieldGroupLegend } from '@slotted/react/field-group';
import { Stack } from '@slotted/react/stack';

export default function FieldGroupWords() {
  return (
    <Stack gap={6}>
      <FieldGroup necessity="optional" messages={{ optional: '(skip if none)' }}>
        <FieldGroupLegend>Hazard labels</FieldGroupLegend>
        <FieldGroupContent>
          <Stack gap={2}>
            <Checkbox>Flammable</Checkbox>
            <Checkbox>Fragile</Checkbox>
          </Stack>
        </FieldGroupContent>
      </FieldGroup>

      <FieldGroup necessity="words" required messages={{ required: '(mandatory)' }}>
        <FieldGroupLegend>Customs forms</FieldGroupLegend>
        <FieldGroupContent>
          <Stack gap={2}>
            <Checkbox defaultChecked>Commercial invoice</Checkbox>
            <Checkbox>Certificate of origin</Checkbox>
          </Stack>
        </FieldGroupContent>
      </FieldGroup>
    </Stack>
  );
}
