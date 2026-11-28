import { ColorPicker } from '@slotted/react/color-picker';
import { Inline } from '@slotted/react/inline';

export default function ColorPickerAlphaExample() {
  return (
    <Inline gap={5}>
      <ColorPicker defaultValue="rgb(22 163 74 / 60%)" />
      <ColorPicker alpha={false} defaultValue="#16A34A" />
    </Inline>
  );
}
