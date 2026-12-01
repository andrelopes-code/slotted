import { Check } from 'lucide-react';

import type { AppearancePreset } from '../lib/appearance-presets';
import { specimenStyle } from './appearance-specimen';
import AppearanceOption from './AppearanceOption';

interface AppearancePresetCardProps {
  preset: AppearancePreset;
  checked: boolean;
  onChoose: () => void;
}

/** A preset as one row: a chip in its accent, corners and type, its name and its note. */
export default function AppearancePresetCard({
  preset,
  checked,
  onChoose,
}: AppearancePresetCardProps) {
  return (
    <AppearanceOption
      group="docs-appearance-preset"
      label={`${preset.name}: ${preset.note}`}
      checked={checked}
      className="docs-appearance-preset"
      onSelect={onChoose}
    >
      <span
        className="docs-appearance-chip"
        data-slotted-seeds=""
        style={specimenStyle(preset.appearance)}
        aria-hidden="true"
      >
        <span className="docs-appearance-chip-glyph">Aa</span>
      </span>
      <span className="docs-appearance-preset-name" aria-hidden="true">
        {preset.name}
      </span>
      <span className="docs-appearance-preset-note" aria-hidden="true">
        {preset.note}
      </span>
      <span className="docs-appearance-preset-mark" aria-hidden="true">
        {checked && <Check size={14} strokeWidth={2.5} />}
      </span>
    </AppearanceOption>
  );
}
