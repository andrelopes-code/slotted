import { Clock } from '@slotted/react/clock';
import { plainTime } from '@slotted/core/date';

export default function ClockNow() {
  return (
    <Clock
      aria-label="Reschedule pickup"
      defaultValue={plainTime(14, 30)}
      now={plainTime(10, 20)}
    />
  );
}
