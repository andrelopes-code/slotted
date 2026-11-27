import { Component } from '@angular/core';
import {
  SlCalendar,
  SlCalendarDay,
  SlCalendarDayMark,
  SlCalendarDayMarks,
  SlCalendarDayValue,
} from '@slotted/angular/calendar';
import { plainDate, toISODate, type PlainDate } from '@slotted/core/date';

type DataTone = 'data-1' | 'data-2' | 'data-3';

interface Ledger {
  readonly total: string;
  readonly entries: readonly { readonly tone: DataTone; readonly open?: boolean }[];
}

const LEDGER = new Map<string, Ledger>([
  ['2026-10-06', { total: '4,200', entries: [{ tone: 'data-1' }, { tone: 'data-2' }] }],
  ['2026-10-14', { total: '1,150', entries: [{ tone: 'data-3' }] }],
  ['2026-10-20', { total: '9,800', entries: [{ tone: 'data-1' }, { tone: 'data-2', open: true }] }],
  ['2026-10-27', { total: '640', entries: [{ tone: 'data-2', open: true }] }],
]);

@Component({
  selector: 'app-calendar-fill',
  imports: [SlCalendar, SlCalendarDay, SlCalendarDayMark, SlCalendarDayMarks, SlCalendarDayValue],
  template: `
    <div
      slCalendar
      aria-label="Receivables by due date"
      dayAlign="start"
      layout="fill"
      lines
      outsideDays="hidden"
      todayMark="disc"
      [defaultValue]="due"
      [today]="today"
    >
      <ng-template slCalendarDay let-date>
        @if (ledgerOf(date); as ledger) {
          <span slCalendarDayValue>{{ ledger.total }}</span>
          <span slCalendarDayMarks>
            @for (entry of ledger.entries; track $index) {
              <span slCalendarDayMark [hollow]="entry.open ?? false" [tone]="entry.tone"></span>
            }
          </span>
        }
      </ng-template>
    </div>
  `,
})
export class CalendarFill {
  protected readonly due = plainDate(2026, 10, 20);
  protected readonly today = plainDate(2026, 10, 14);

  protected ledgerOf(date: PlainDate): Ledger | undefined {
    return LEDGER.get(toISODate(date));
  }
}
