import { Field, FieldError, FieldLabel } from '@slotted/react/field';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';

export default function SegmentedControlStates() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Carrier service</FieldLabel>
        <SegmentedControl defaultValue="ground">
          <Segment value="ground">Ground</Segment>
          <Segment value="air">Air</Segment>
          <Segment disabled value="sea">
            Sea
          </Segment>
        </SegmentedControl>
      </Field>
      <Field>
        <FieldLabel>Billing currency</FieldLabel>
        <SegmentedControl defaultValue="usd" disabled>
          <Segment value="usd">USD</Segment>
          <Segment value="eur">EUR</Segment>
        </SegmentedControl>
      </Field>
      <Field>
        <FieldLabel>Fiscal quarter</FieldLabel>
        <SegmentedControl defaultValue="q3" readOnly>
          <Segment value="q1">Q1</Segment>
          <Segment value="q2">Q2</Segment>
          <Segment value="q3">Q3</Segment>
          <Segment value="q4">Q4</Segment>
        </SegmentedControl>
      </Field>
      <Field invalid>
        <FieldLabel>Delivery window</FieldLabel>
        <SegmentedControl required>
          <Segment value="morning">Morning</Segment>
          <Segment value="afternoon">Afternoon</Segment>
          <Segment value="evening">Evening</Segment>
        </SegmentedControl>
        <FieldError>Choose a delivery window before scheduling.</FieldError>
      </Field>
    </Stack>
  );
}
