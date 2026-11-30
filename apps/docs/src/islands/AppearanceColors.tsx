import { SEEDS, type Appearance, type SeedKey } from '../lib/appearance';
import { ACCENTS, NEUTRALS } from '../lib/appearance-options';
import AppearanceSeed from './AppearanceSeed';
import AppearanceSwatches from './AppearanceSwatches';

interface AppearanceColorsProps {
  appearance: Appearance;
  onChange: (next: Partial<Appearance>) => void;
}

const STATUS: readonly SeedKey[] = ['success', 'warning', 'danger', 'info'];

/** The six seeds: accent and neutral with curated discs, the four status tones as fields. */
export default function AppearanceColors({ appearance, onChange }: AppearanceColorsProps) {
  const accent = seed('accent');
  const neutral = seed('neutral');

  return (
    <>
      <AppearanceSeed
        label="Accent"
        value={appearance.accent}
        fallback={accent.fallback}
        presets={ACCENTS.map((swatch) => swatch.value || accent.fallback)}
        onChange={(value) => {
          onChange({ accent: value });
        }}
      />
      <AppearanceSwatches
        label="Accent"
        swatches={ACCENTS}
        value={appearance.accent}
        fallback={accent.fallback}
        onChange={(value) => {
          onChange({ accent: value });
        }}
      />

      <AppearanceSeed
        label="Neutral"
        value={appearance.neutral}
        fallback={neutral.fallback}
        onChange={(value) => {
          onChange({ neutral: value });
        }}
      />
      <AppearanceSwatches
        label="Neutral"
        swatches={NEUTRALS}
        value={appearance.neutral}
        fallback={neutral.fallback}
        onChange={(value) => {
          onChange({ neutral: value });
        }}
      />

      {STATUS.map((key) => (
        <AppearanceSeed
          key={key}
          label={seed(key).label}
          value={appearance[key]}
          fallback={seed(key).fallback}
          onChange={(value) => {
            onChange({ [key]: value });
          }}
        />
      ))}
    </>
  );
}

function seed(key: SeedKey): (typeof SEEDS)[number] {
  return SEEDS.find((item) => item.key === key) ?? { key, label: key, fallback: '' };
}
