import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Slider } from '@slotted/react/slider';

export default function SliderBasic() {
  return (
    <Field>
      <FieldLabel>Discount cap</FieldLabel>
      <Slider defaultValue={0.15} format={{ style: 'percent' }} max={0.5} step={0.01} />
      <FieldDescription>Largest discount a sales rep approves without review.</FieldDescription>
    </Field>
  );
}
