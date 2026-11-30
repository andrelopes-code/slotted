import { Check } from 'lucide-react';

import type { AppearancePreset } from '../lib/appearance-presets';
import { specimenStyle } from './appearance-specimen';
import AppearanceOption from './AppearanceOption';

interface AppearancePresetCardProps {
  preset: AppearancePreset;
  checked: boolean;
  onChoose: () => void;
}

/** A preset drawn in itself: its surface, type, button, corners, depth and status tones. */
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
        className="docs-appearance-specimen"
        data-slotted-seeds=""
        style={specimenStyle(preset.appearance)}
        aria-hidden="true"
      >
        <span className="docs-appearance-specimen-card">
          <span className="docs-appearance-specimen-glyph">Aa</span>
          <span className="docs-appearance-specimen-button">Save</span>
          <span className="docs-appearance-specimen-tones">
            <i data-tone="success" />
            <i data-tone="warning" />
            <i data-tone="danger" />
            <i data-tone="info" />
          </span>
        </span>
      </span>

      <span className="docs-appearance-preset-name" aria-hidden="true">
        {preset.name}
      </span>
      <span className="docs-appearance-preset-note" aria-hidden="true">
        {preset.note}
      </span>
      <span className="docs-appearance-preset-mark" aria-hidden="true">
        {checked && <Check size={12} strokeWidth={3} />}
      </span>
    </AppearanceOption>
  );
}
