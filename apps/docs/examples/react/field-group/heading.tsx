import { FieldGroup, FieldGroupContent, FieldGroupLegend } from '@slotted/react/field-group';
import { Radio, RadioGroup } from '@slotted/react/radio-group';
import { Heading } from '@slotted/react/typography';

export default function FieldGroupHeading() {
  return (
    <FieldGroup required necessity="words">
      <FieldGroupLegend>
        <Heading level={2} size="md">
          Where does the return ship from?
        </Heading>
      </FieldGroupLegend>
      <FieldGroupContent>
        <RadioGroup name="origin" defaultValue="seattle">
          <Radio value="seattle">Seattle warehouse</Radio>
          <Radio value="reno">Reno warehouse</Radio>
          <Radio value="customer">The customer’s address</Radio>
        </RadioGroup>
      </FieldGroupContent>
    </FieldGroup>
  );
}
