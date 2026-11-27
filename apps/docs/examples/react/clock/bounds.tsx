import { Clock } from '@slotted/react/clock';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

const isLunch = (time: PlainTime) => time.hour === 12;

export default function ClockBounds() {
  return (
    <Clock
      aria-label="Service visit"
      defaultValue={plainTime(9, 0)}
      isTimeUnavailable={isLunch}
      max={plainTime(18, 0)}
      min={plainTime(8, 0)}
    />
  );
}
