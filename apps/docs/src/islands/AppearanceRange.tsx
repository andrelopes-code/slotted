import { Slider } from '@slotted/react/slider';

import type { RangeSpec } from '../lib/appearance-options';

interface AppearanceRangeProps {
  spec: RangeSpec;
  value: number;
  onChange: (value: number) => void;
}

/** One scale of the theme: its name and value on one line, the slider below. */
export default function AppearanceRange({ spec, value, onChange }: AppearanceRangeProps) {
  const shown =
    spec.key === 'motion' && value === 0
      ? 'Off'
      : `${String(Math.round(value * 1000) / 1000)}${spec.unit}`;

  return (
    <div className="docs-appearance-field">
      <div className="docs-appearance-head">
        <span>{spec.label}</span>
        <output>{shown}</output>
      </div>
      <Slider
        aria-label={spec.label}
        valueLabel="none"
        size="sm"
        min={spec.min}
        max={spec.max}
        step={spec.step}
        value={value}
        onValueChange={(next) => {
          onChange(Number(next));
        }}
      />
    </div>
  );
}
