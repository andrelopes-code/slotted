import { NumberField } from '@slotted/react/number-field';

import type { NumberSpec } from '../lib/appearance-options';

interface AppearanceNumberProps {
  label: string;
  spec: NumberSpec;
  value: number;
  onChange: (value: number) => void;
}

/** An axis's value as a field, so a value between or beyond its stops can be written. */
export default function AppearanceNumber({ label, spec, value, onChange }: AppearanceNumberProps) {
  return (
    <span className="docs-appearance-number">
      <NumberField
        aria-label={`${label} value`}
        size="sm"
        min={spec.min}
        max={spec.max}
        step={spec.step}
        format={{ maximumFractionDigits: 2 }}
        end={spec.unit === '' ? undefined : spec.unit}
        value={value}
        onValueChange={(next) => {
          if (next !== null) onChange(next);
        }}
      />
    </span>
  );
}
