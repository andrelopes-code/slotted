import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';

export default function SegmentedControlField() {
  return (
    <Field size="lg">
      <FieldLabel>Invoice currency</FieldLabel>
      <SegmentedControl defaultValue="usd" name="currency">
        <Segment value="usd">USD</Segment>
        <Segment value="eur">EUR</Segment>
        <Segment value="gbp">GBP</Segment>
      </SegmentedControl>
      <FieldDescription>Totals convert at the exchange rate of the issue date.</FieldDescription>
    </Field>
  );
}
