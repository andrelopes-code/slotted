import type { Appearance } from '../lib/appearance';
import type { RangeSpec } from '../lib/appearance-options';
import AppearanceRange from './AppearanceRange';

interface AppearanceRangesProps {
  specs: readonly RangeSpec[];
  appearance: Appearance;
  onChange: (next: Partial<Appearance>) => void;
}

/** The continuous scales of one section, a slider each. */
export default function AppearanceRanges({ specs, appearance, onChange }: AppearanceRangesProps) {
  return specs.map((spec) => (
    <AppearanceRange
      key={spec.key}
      spec={spec}
      value={appearance[spec.key]}
      onChange={(value) => {
        onChange({ [spec.key]: value });
      }}
    />
  ));
}
