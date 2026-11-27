import {
  Calendar,
  CalendarDayMark,
  CalendarDayMarks,
  CalendarDayValue,
} from '@slotted/react/calendar';
import { plainDate, toISODate, type PlainDate } from '@slotted/core/date';

type DataTone = 'data-1' | 'data-2' | 'data-3';

interface Ledger {
  readonly total: string;
  readonly entries: readonly { readonly tone: DataTone; readonly open?: boolean }[];
}

const TODAY = plainDate(2026, 10, 14);

const LEDGER = new Map<string, Ledger>([
  ['2026-10-06', { total: '4,200', entries: [{ tone: 'data-1' }, { tone: 'data-2' }] }],
  ['2026-10-14', { total: '1,150', entries: [{ tone: 'data-3' }] }],
  ['2026-10-20', { total: '9,800', entries: [{ tone: 'data-1' }, { tone: 'data-2', open: true }] }],
  ['2026-10-27', { total: '640', entries: [{ tone: 'data-2', open: true }] }],
]);

export default function CalendarFill() {
  return (
    <Calendar
      aria-label="Receivables by due date"
      dayAlign="start"
      defaultValue={plainDate(2026, 10, 20)}
      layout="fill"
      lines
      outsideDays="hidden"
      renderDay={renderLedger}
      today={TODAY}
      todayMark="disc"
    />
  );
}

function renderLedger(date: PlainDate) {
  const ledger = LEDGER.get(toISODate(date));

  if (ledger === undefined) return null;

  return (
    <>
      <CalendarDayValue>{ledger.total}</CalendarDayValue>
      <CalendarDayMarks>
        {ledger.entries.map((entry, index) => (
          <CalendarDayMark hollow={entry.open} key={index} tone={entry.tone} />
        ))}
      </CalendarDayMarks>
    </>
  );
}
