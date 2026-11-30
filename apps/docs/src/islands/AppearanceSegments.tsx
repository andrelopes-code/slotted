import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import type { ReactNode } from 'react';

interface AppearanceSegmentsProps {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  /** The head's end: a field that writes a value no segment names. */
  end?: ReactNode;
  onChange: (value: string) => void;
}

/** One axis with a few named values: the label above, every value in one row below. */
export default function AppearanceSegments({
  label,
  value,
  options,
  end,
  onChange,
}: AppearanceSegmentsProps) {
  return (
    <div className="docs-appearance-field">
      <div className="docs-appearance-head">
        <span>{label}</span>
        {end}
      </div>
      <SegmentedControl
        aria-label={label}
        size="sm"
        fullWidth
        value={value}
        onValueChange={onChange}
      >
        {options.map((option) => (
          <Segment key={option.value} value={option.value}>
            {option.label}
          </Segment>
        ))}
      </SegmentedControl>
    </div>
  );
}
