import { sameAppearance, type Appearance } from '../lib/appearance';
import { PRESETS } from '../lib/appearance-presets';
import AppearancePresetCard from './AppearancePresetCard';

interface AppearancePresetsProps {
  value: Appearance;
  onChoose: (appearance: Appearance) => void;
}

/** Whole appearances in one press; none is checked once a control leaves the chosen one. */
export default function AppearancePresets({ value, onChoose }: AppearancePresetsProps) {
  return (
    <div className="docs-appearance-presets" role="radiogroup" aria-label="Presets">
      {PRESETS.map((preset) => (
        <AppearancePresetCard
          key={preset.name}
          preset={preset}
          checked={sameAppearance(preset.appearance, value)}
          onChoose={() => {
            onChoose(preset.appearance);
          }}
        />
      ))}
    </div>
  );
}
