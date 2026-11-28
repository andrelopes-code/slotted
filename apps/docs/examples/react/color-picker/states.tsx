import { ColorPicker } from '@slotted/react/color-picker';
import { Inline } from '@slotted/react/inline';

export default function ColorPickerStatesExample() {
  return (
    <Inline gap={5}>
      <ColorPicker defaultValue="#64748B" disabled />
      <ColorPicker defaultValue="#0D9488" readOnly />
      <ColorPicker defaultValue="#DC2626" invalid />
    </Inline>
  );
}
