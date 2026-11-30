import type { CSSProperties, ReactNode } from 'react';

import AppearanceOption from './AppearanceOption';

interface AppearanceTilesProps<T extends string | number> {
  label: string;
  value: T;
  columns: number;
  options: readonly { value: T; label: string; sample: string; style: CSSProperties }[];
  /** The head's end in place of the chosen value's name: a field that writes any value. */
  end?: ReactNode;
  onChange: (value: T) => void;
}

/**
 * One axis whose values read best as pictures: the label and the chosen value
 * on one line, a tile per value below, each drawing its sample in itself.
 */
export default function AppearanceTiles<T extends string | number>({
  label,
  value,
  columns,
  options,
  end,
  onChange,
}: AppearanceTilesProps<T>) {
  const chosen = options.find((option) => option.value === value)?.label ?? 'Custom';

  return (
    <div className="docs-appearance-field">
      <div className="docs-appearance-head">
        <span>{label}</span>
        {end ?? <output>{chosen}</output>}
      </div>
      <div
        className="docs-appearance-tiles"
        role="radiogroup"
        aria-label={label}
        style={{ '--tiles': columns } as CSSProperties}
      >
        {options.map((option) => (
          <AppearanceOption
            key={option.value}
            group={`docs-appearance-${label.toLowerCase()}`}
            label={option.label}
            checked={option.value === value}
            className="docs-appearance-tile"
            style={option.style}
            onSelect={() => {
              onChange(option.value);
            }}
          >
            <span className="docs-appearance-sample" aria-hidden="true">
              {option.sample}
            </span>
            <span className="docs-appearance-tile-label" aria-hidden="true">
              {option.label}
            </span>
          </AppearanceOption>
        ))}
      </div>
    </div>
  );
}
