import { Switch } from '@slotted/react/switch';

import { SHADOWS, type Appearance, type Shadows } from '../lib/appearance';
import { CUSTOM, RANGES } from '../lib/appearance-options';
import {
  BORDER_SEGMENTS,
  DENSITY_SEGMENTS,
  densityOf,
  densityValues,
  FOCUS_TILES,
  FONT_TILES,
  RADIUS_SEGMENTS,
  WEIGHT_SEGMENTS,
} from './appearance-choices';
import AppearanceColors from './AppearanceColors';
import AppearanceNumber from './AppearanceNumber';
import AppearanceRanges from './AppearanceRanges';
import AppearanceSection from './AppearanceSection';
import AppearanceSegments from './AppearanceSegments';
import AppearanceTiles from './AppearanceTiles';

interface AppearanceCustomizeProps {
  appearance: Appearance;
  onChange: (next: Partial<Appearance>) => void;
}

/** Every axis of the theme, grouped as the theme groups its tokens. */
export default function AppearanceCustomize({ appearance, onChange }: AppearanceCustomizeProps) {
  const sectionProps = { appearance, onChange };

  return (
    <>
      <AppearanceSection title="Color" section="color" {...sectionProps}>
        <AppearanceColors appearance={appearance} onChange={onChange} />
      </AppearanceSection>

      <AppearanceSection title="Shape" section="shape" {...sectionProps}>
        <AppearanceSegments
          label="Radius"
          value={String(appearance.radius)}
          options={RADIUS_SEGMENTS}
          end={
            <AppearanceNumber
              label="Radius"
              spec={CUSTOM.radius}
              value={appearance.radius}
              onChange={(radius) => {
                onChange({ radius });
              }}
            />
          }
          onChange={(radius) => {
            onChange({ radius: Number(radius) });
          }}
        />
        <div className="docs-appearance-row">
          <span>Pill controls</span>
          <Switch
            aria-label="Pill controls"
            size="sm"
            checked={appearance.pill}
            onCheckedChange={(pill) => {
              onChange({ pill });
            }}
          />
        </div>
        <AppearanceSegments
          label="Border"
          value={String(appearance.border)}
          options={BORDER_SEGMENTS}
          end={
            <AppearanceNumber
              label="Border"
              spec={CUSTOM.border}
              value={appearance.border}
              onChange={(border) => {
                onChange({ border });
              }}
            />
          }
          onChange={(border) => {
            onChange({ border: Number(border) });
          }}
        />
      </AppearanceSection>

      <AppearanceSection title="Typography" section="type" {...sectionProps}>
        <AppearanceTiles
          label="Typeface"
          columns={3}
          value={appearance.font}
          options={FONT_TILES}
          onChange={(font) => {
            onChange({ font });
          }}
        />
        <AppearanceSegments
          label="Control weight"
          value={String(appearance.weight)}
          options={WEIGHT_SEGMENTS}
          end={
            <AppearanceNumber
              label="Control weight"
              spec={CUSTOM.weight}
              value={appearance.weight}
              onChange={(weight) => {
                onChange({ weight });
              }}
            />
          }
          onChange={(weight) => {
            onChange({ weight: Number(weight) });
          }}
        />
        <AppearanceRanges specs={RANGES.type} {...sectionProps} />
      </AppearanceSection>

      <AppearanceSection title="Space" section="space" {...sectionProps}>
        <AppearanceSegments
          label="Density"
          value={densityOf(appearance)}
          options={DENSITY_SEGMENTS}
          onChange={(label) => {
            onChange(densityValues(label));
          }}
        />
        <AppearanceRanges specs={RANGES.space} {...sectionProps} />
      </AppearanceSection>

      <AppearanceSection title="Depth and motion" section="depth" {...sectionProps}>
        <AppearanceSegments
          label="Shadows"
          value={appearance.shadows}
          options={SHADOWS}
          onChange={(shadows) => {
            onChange({ shadows: shadows as Shadows });
          }}
        />
        <AppearanceTiles
          label="Focus"
          columns={4}
          value={appearance.focus}
          options={FOCUS_TILES}
          sampleClassName="docs-appearance-focus"
          onChange={(focus) => {
            onChange({ focus });
          }}
        />
        <AppearanceRanges specs={RANGES.depth} {...sectionProps} />
      </AppearanceSection>
    </>
  );
}
