import { Clock } from '@slotted/react/clock';
import { plainTime } from '@slotted/core/date';

const SHIFTS = {
  afternoon: 'Late shift',
  evening: 'Closing shift',
  hours: 'Start hour',
  minutes: 'Start minute',
  morning: 'Early shift',
  night: 'Night shift',
};

export default function ClockLocale() {
  return (
    <Clock
      aria-label="Shift start"
      defaultValue={plainTime(6, 0)}
      locale="en-GB"
      messages={SHIFTS}
    />
  );
}
