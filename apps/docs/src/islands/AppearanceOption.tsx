import type { CSSProperties, ReactNode } from 'react';

interface AppearanceOptionProps {
  group: string;
  label: string;
  checked: boolean;
  className: string;
  style?: CSSProperties | undefined;
  children: ReactNode;
  onSelect: () => void;
}

/**
 * One choice drawn as a tile over a native radio: the radios of one group
 * share a name, so arrow keys move and choose the platform's own way.
 */
export default function AppearanceOption({
  group,
  label,
  checked,
  className,
  style,
  children,
  onSelect,
}: AppearanceOptionProps) {
  return (
    <label className={className} style={style} title={label}>
      <input
        className="docs-appearance-radio"
        type="radio"
        name={group}
        aria-label={label}
        checked={checked}
        onChange={onSelect}
      />
      {children}
    </label>
  );
}
