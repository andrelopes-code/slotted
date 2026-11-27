import { DateTimeField } from '@slotted/react/datetime-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import {
  dayOfWeek,
  plainDate,
  plainDateTime,
  plainTime,
  type PlainDate,
  type PlainTime,
} from '@slotted/core/date';

const EARLIEST = plainDateTime(plainDate(2026, 10, 5), plainTime(9, 0));
const LATEST = plainDateTime(plainDate(2026, 10, 30), plainTime(17, 0));
const OPENS = plainTime(9, 0);
const CLOSES = plainTime(17, 0);

const isSunday = (date: PlainDate) => dayOfWeek(date) === 0;
const isLunchHour = (time: PlainTime) => time.hour === 12;

export default function DateTimeFieldLimits() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Pickup slot</FieldLabel>
        <DateTimeField
          defaultValue={plainDateTime(plainDate(2026, 10, 12), plainTime(18, 30))}
          hourCycle={24}
          locale="en-US"
          max={LATEST}
          maxTime={CLOSES}
          min={EARLIEST}
          minTime={OPENS}
        />
        <FieldDescription>
          Pickups run from October 5 to October 30, between 09:00 and 17:00 on every day.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Delivery slot</FieldLabel>
        <DateTimeField
          defaultValue={plainDateTime(plainDate(2026, 10, 13), plainTime(14, 0))}
          hourCycle={24}
          isDateUnavailable={isSunday}
          isTimeUnavailable={isLunchHour}
          locale="en-US"
        />
        <FieldDescription>No deliveries on Sundays or between 12:00 and 12:59.</FieldDescription>
      </Field>
    </Stack>
  );
}
