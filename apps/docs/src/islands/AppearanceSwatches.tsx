import type { CSSProperties } from 'react';

import type { Swatch } from '../lib/appearance-options';
import AppearanceOption from './AppearanceOption';

interface AppearanceSwatchesProps {
  label: string;
  swatches: readonly Swatch[];
  value: string;
  fallback: string;
  onChange: (value: string) => void;
}

/** A seed's curated values as a row of discs; the empty value is drawn in the theme's own seed. */
export default function AppearanceSwatches({
  label,
  swatches,
  value,
  fallback,
  onChange,
}: AppearanceSwatchesProps) {
  return (
    <div className="docs-appearance-swatches" role="radiogroup" aria-label={label}>
      {swatches.map((swatch) => (
        <AppearanceOption
          key={swatch.name}
          group={`docs-appearance-${label.toLowerCase()}`}
          label={swatch.name}
          checked={swatch.value === value}
          className="docs-appearance-swatch"
          style={{ '--swatch': swatch.value || fallback } as CSSProperties}
          onSelect={() => {
            onChange(swatch.value);
          }}
        >
          <span className="docs-appearance-disc" aria-hidden="true" />
        </AppearanceOption>
      ))}
    </div>
  );
}
