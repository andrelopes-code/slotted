import { Clock } from '@slotted/react/clock';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

const APPOINTMENTS = [
  plainTime(8, 40),
  plainTime(9, 20),
  plainTime(10, 10),
  plainTime(13, 45),
  plainTime(15, 20),
  plainTime(18, 30),
];

const isBooked = (time: PlainTime) => time.hour === 10;

export default function ClockSlots() {
  return (
    <Clock
      aria-label="Receiving appointment"
      defaultValue={plainTime(13, 45)}
      isTimeUnavailable={isBooked}
      options={APPOINTMENTS}
      renderSlot={(slot) => (slot.unavailable ? `${slot.label} booked` : slot.label)}
    />
  );
}
