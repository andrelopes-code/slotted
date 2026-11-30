import { ColorField } from '@slotted/react/color-picker';

interface AppearanceSeedProps {
  label: string;
  value: string;
  fallback: string;
  presets?: readonly string[] | undefined;
  onChange: (value: string) => void;
}

/** One seed: every color of its tone is derived from the value written here. */
export default function AppearanceSeed({
  label,
  value,
  fallback,
  presets,
  onChange,
}: AppearanceSeedProps) {
  return (
    <div className="docs-appearance-row">
      <span>{label}</span>
      <span className="docs-appearance-color">
        <ColorField
          aria-label={label}
          size="sm"
          value={value === '' ? fallback : value}
          presets={presets}
          onValueChange={(next) => {
            onChange(next.toLowerCase() === fallback ? '' : next);
          }}
        />
      </span>
    </div>
  );
}
