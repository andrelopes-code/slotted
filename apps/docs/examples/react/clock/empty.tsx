import { Clock } from '@slotted/react/clock';
import type { PlainTime } from '@slotted/core/date';

const NO_TIMES: readonly PlainTime[] = [];

export default function ClockEmpty() {
  return (
    <Clock
      aria-label="Dock appointment"
      messages={{ empty: 'No dock appointments left today.' }}
      options={NO_TIMES}
    />
  );
}
