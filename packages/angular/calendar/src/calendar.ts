import {
  addDays,
  clampDate,
  compareDate,
  createDateFormat,
  dayOfWeek,
  endOfWeek,
  isDateInRange,
  isSameDate,
  monthGrid,
  plainDate,
  plainSpaces,
  quarterEnd,
  quarterStart,
  startOfWeek,
  stepMonth,
  stepYear,
  todayIn,
  toISODate,
  visibleMonths,
  weekRulesOf,
  weekSpan,
  yearPage,
  yearQuarterOf,
} from '@slotted/core/date';
import type {
  CalendarDay,
  CalendarWeek,
  MonthYearPart,
  PlainDate,
  PlainYearMonth,
} from '@slotted/core/date';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';
import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  Directive,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  linkedSignal,
  numberAttribute,
  output,
  signal,
  TemplateRef,
  ViewEncapsulation,
} from '@angular/core';
import type { OnInit } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { injectLocale, injectMessages } from '@slotted/angular/i18n';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlTooltip,
  SlTooltipContent,
  SlTooltipLayer,
  SlTooltipTrigger,
} from '@slotted/angular/tooltip';
import { calendarMessages, type CalendarMessages, type PartialMessages } from '@slotted/core/i18n';

import { injectCalendarDefaults } from './calendar-defaults';
import type {
  CalendarCalendar,
  CalendarDayAlign,
  CalendarDayMarkTone,
  CalendarGranularity,
  CalendarMark,
  CalendarOutsideDays,
  CalendarSelectionMode,
  CalendarTodayMark,
  CalendarValue,
  CalendarView,
  DateRange,
} from './calendar-defaults';
import {
  isRange,
  isSameValue,
  isSelected,
  nextValue,
  previewRun,
  rangeStateOf,
} from './calendar-selection';
import {
  lowestView,
  periodKey,
  periodSpan,
  periodStateOf,
  snapToPeriods,
  viewWithin,
  WALKS_TO,
} from './calendar-periods';
import type { PeriodState } from './calendar-periods';

/** How many years one page of the year view holds. */
const YEAR_PAGE = 12;
/** The heading needs an identifier every grid can point `aria-labelledby` at. */
let sequence = 0;

/** What a day is, for the content a day template draws in it. */
export interface CalendarDayState {
  readonly outside: boolean;
  readonly selected: boolean;
  readonly today: boolean;
  readonly unavailable: boolean;
}

/** The template of a day's content, under its number. */
@Directive({ selector: 'ng-template[slCalendarDay]', standalone: true })
export class SlCalendarDay {
  readonly template =
    inject<TemplateRef<{ $implicit: PlainDate; state: CalendarDayState }>>(TemplateRef);
}

/** The template of a day's tooltip, for the days `when` answers true for; every day unless stated. */
@Directive({ selector: 'ng-template[slCalendarDayTooltip]', standalone: true })
export class SlCalendarDayTooltip {
  /** The days that have a tooltip; every day by default. */
  readonly when = input<(date: PlainDate) => boolean>(() => true);

  readonly template =
    inject<TemplateRef<{ $implicit: PlainDate; state: CalendarDayState }>>(TemplateRef);
}

/** A row of marks in a day, one per record, under the day's number. */
@Directive({
  selector: '[slCalendarDayMarks]',
  standalone: true,
  host: { 'data-part': 'day-marks', 'data-part-day-marks': '' },
})
export class SlCalendarDayMarks {}

/**
 * One record of a day: a dot in a tone or a data palette slot, and a ring
 * when the record is still open, so its state is not told by color alone.
 */
@Directive({
  selector: '[slCalendarDayMark]',
  standalone: true,
  host: {
    'data-part': 'day-mark',
    'data-part-day-mark': '',
    '[attr.data-tone]': 'tone() ?? null',
    '[attr.data-hollow]': "hollow() ? '' : null",
  },
})
export class SlCalendarDayMark {
  /** A tone or a data palette slot (`data-1` to `data-8`). Defaults to `accent`. */
  readonly tone = input<CalendarDayMarkTone | undefined>(undefined);
  /** Draws the mark as a ring, for a record that is still open. */
  readonly hollow = input(false, { transform: booleanAttribute });
}

/**
 * A short figure of the day (its total): one line in tabular figures at the
 * end of the day, hidden where the calendar is too narrow to read it.
 */
@Directive({
  selector: '[slCalendarDayValue]',
  standalone: true,
  host: { 'data-part': 'day-value', 'data-part-day-value': '' },
})
export class SlCalendarDayValue {}

/**
 * A month grid in which the reader chooses a date, several dates or a range.
 *
 * A month grid, and the two pages above it.
 *
 * **It is a real `table` with the `grid` role on it.** The APG's own note is
 * why nothing here writes `row`, `columnheader` or `gridcell`: those are
 * implied by `tr`, `th` and `td`, and writing them again would duplicate
 * semantics the platform already gives.
 *
 * **The date the reader is on and the date the reader has chosen are two
 * values**, and each has a model of its own — a product that pages a calendar
 * from outside it has nowhere else to say so.
 *
 * **A date the predicate refuses stays reachable.** It carries `aria-disabled`
 * rather than being taken out of the grid, so a reader can arrow onto it, hear
 * why it is out, and arrow past it.
 */
@Component({
  selector: '[slCalendar]',
  standalone: true,
  exportAs: 'slCalendar',
  imports: [
    NgTemplateOutlet,
    SlGlyph,
    SlIcon,
    SlTooltip,
    SlTooltipContent,
    SlTooltipLayer,
    SlTooltipTrigger,
  ],
  template: `@if (header() && currentView() !== 'day') {
      <ng-container
        [ngTemplateOutlet]="monthHeader"
        [ngTemplateOutletContext]="{
          $implicit: periodHeading(),
          id: headingId,
          first: true,
          last: true,
        }"
      />
    }

    @switch (currentView()) {
      @case ('day') {
        <div data-part="grids" data-part-grids="">
          @for (
            month of shownMonths();
            track month.year * 12 + month.month;
            let index = $index, first = $first, last = $last
          ) {
            <div data-part="month" data-part-month="">
              @if (header()) {
                <ng-container
                  [ngTemplateOutlet]="monthHeader"
                  [ngTemplateOutletContext]="{
                    $implicit: headingOf(month),
                    id: headingId + '-' + index,
                    first,
                    last,
                  }"
                />
              }
              <table
                data-part="grid"
                data-part-grid=""
                role="grid"
                [attr.aria-labelledby]="header() ? headingId + '-' + index : null"
              >
                <caption data-part="grid-caption" data-part-grid-caption="">
                  {{
                    captionOf(month)
                  }}
                </caption>
                <thead>
                  <tr data-part="week-headers" data-part-week-headers="">
                    @if (resolvedWeekNumbers()) {
                      <th data-part="week-number" data-part-week-number="" aria-hidden="true"></th>
                    }
                    @for (name of weekdayNames(); track $index) {
                      <th
                        data-part="week-header"
                        data-part-week-header=""
                        scope="col"
                        [attr.abbr]="weekdayLong()[$index]"
                      >
                        {{ name }}
                      </th>
                    }
                  </tr>
                </thead>
                <tbody>
                  @for (week of weeksOf(month); track week.weekNumber) {
                    <tr data-part="week" data-part-week="">
                      @if (resolvedWeekNumbers()) {
                        <th data-part="week-number" data-part-week-number="" scope="row">
                          @if (weekChoice()) {
                            <button
                              data-part="week-choice"
                              data-part-week-choice=""
                              tabindex="-1"
                              type="button"
                              [attr.aria-label]="weekName(week)"
                              (click)="pressWeek(week, $event)"
                            >
                              {{ week.weekNumber }}
                            </button>
                          } @else {
                            {{ week.weekNumber }}
                          }
                        </th>
                      }
                      @for (
                        day of week.days;
                        track day.date.year * 400 + day.date.month * 32 + day.date.day
                      ) {
                        <!-- A hidden day is an empty cell and nothing else. It
                           carried the marks of the date it stood for, so a
                           range across a month boundary painted a band with no
                           digits under it. -->
                        <td
                          data-part="cell"
                          data-part-cell=""
                          [attr.data-outside-month]="day.outsideMonth ? '' : null"
                          [attr.data-inert]="drawn(day) && inert(day.date) ? '' : null"
                          [attr.data-unavailable]="
                            !drawn(day) ? null : unavailable(day.date) ? '' : null
                          "
                          [attr.data-selected]="!drawn(day) ? null : chosen(day.date) ? '' : null"
                          [attr.data-range-start]="
                            drawn(day) && rangeState(day.date) === 'start' ? '' : null
                          "
                          [attr.data-range-end]="
                            drawn(day) && rangeState(day.date) === 'end' ? '' : null
                          "
                          [attr.data-in-range]="
                            drawn(day) && rangeState(day.date) === 'inside' ? '' : null
                          "
                          [attr.data-preview]="drawn(day) && proposed(day.date) ? '' : null"
                          [attr.data-over]="drawn(day) && over(day.date) ? '' : null"
                          [attr.data-weekend]="drawn(day) && weekend(day.date) ? '' : null"
                        >
                          @if (drawn(day)) {
                            @if (tooltipOf(day.date); as tooltip) {
                              <ng-container slTooltip>
                                <!-- prettier-ignore -->
                                <span
                              slTooltipTrigger
                              data-part="day"
                              data-part-day=""
                              role="button"
                              [attr.data-today]="isToday(day.date) ? '' : null"
                              [attr.aria-pressed]="chosen(day.date)"
                              [attr.aria-disabled]="refused(day) ? 'true' : null"
                              [tabindex]="tabIndexOf(day.date)"
                              (click)="!refused(day) && select(day.date, 'pointer', $event)"
                              (pointerenter)="hovered.set(day.date)"
                              (pointerleave)="hovered.set(null)"
                              [attr.aria-label]="dayLabel()?.(day.date) ?? null"
                            ><ng-container [ngTemplateOutlet]="dayBody" [ngTemplateOutletContext]="{ $implicit: day }" /></span>
                                <ng-template slTooltipLayer>
                                  <span slTooltipContent>
                                    <ng-container
                                      [ngTemplateOutlet]="tooltip.template"
                                      [ngTemplateOutletContext]="{
                                        $implicit: day.date,
                                        state: dayState(day),
                                      }"
                                    />
                                  </span>
                                </ng-template>
                              </ng-container>
                            } @else {
                              <!-- prettier-ignore -->
                              <span
                              data-part="day"
                              data-part-day=""
                              [attr.role]="inert(day.date) ? null : 'button'"
                              [attr.data-today]="isToday(day.date) ? '' : null"
                              [attr.aria-pressed]="inert(day.date) ? null : chosen(day.date)"
                              [attr.aria-disabled]="refused(day) && !inert(day.date) ? 'true' : null"
                              [tabindex]="tabIndexOf(day.date)"
                              (click)="!refused(day) && select(day.date, 'pointer', $event)"
                              (pointerenter)="hovered.set(day.date)"
                              (pointerleave)="hovered.set(null)"
                              [attr.aria-label]="inert(day.date) ? null : (dayLabel()?.(day.date) ?? null)"
                            ><ng-container [ngTemplateOutlet]="dayBody" [ngTemplateOutletContext]="{ $implicit: day }" /></span>
                            }
                          }
                        </td>
                      }
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        </div>
      }
      @case ('month') {
        @if (lowest() === 'month') {
          <div data-part="months" data-part-months="">
            @for (name of monthNames(); track $index) {
              @let first = monthStart($index + 1);
              @let state = periodState(first);
              <button
                data-part="period"
                data-part-period=""
                type="button"
                [attr.aria-label]="monthLabel($index + 1)"
                [attr.data-selected]="state === 'start' || state === 'end' ? '' : null"
                [attr.data-range-start]="state === 'start' ? '' : null"
                [attr.data-range-end]="state === 'end' ? '' : null"
                [attr.data-in-range]="state === 'inside' ? '' : null"
                [attr.aria-pressed]="state === 'start' || state === 'end'"
                [attr.aria-disabled]="periodUnavailable(first) ? 'true' : null"
                [attr.data-unavailable]="periodUnavailable(first) ? '' : null"
                [attr.data-focused]="focused().month === $index + 1 ? '' : null"
                [tabindex]="focused().month === $index + 1 ? 0 : -1"
                (click)="selectPeriod(first, 'pointer', $event)"
              >
                {{ name }}
              </button>
            }
          </div>
        } @else {
          <div data-part="months" data-part-months="">
            @for (name of monthNames(); track $index) {
              <button
                data-part="period"
                data-part-period=""
                type="button"
                [attr.data-selected]="focused().month === $index + 1 ? '' : null"
                [attr.aria-pressed]="focused().month === $index + 1"
                (click)="pickMonth($index + 1, $event)"
              >
                {{ name }}
              </button>
            }
          </div>
        }
      }
      @case ('quarter') {
        <div data-part="quarters" data-part-quarters="">
          @for (quarter of quarters(); track quarter.quarter) {
            @let state = periodState(quarter.start);
            @let reached = focusedQuarter() === quarter.quarter;
            <button
              data-part="period"
              data-part-period=""
              type="button"
              [attr.aria-label]="quarter.label"
              [attr.data-selected]="state === 'start' || state === 'end' ? '' : null"
              [attr.data-range-start]="state === 'start' ? '' : null"
              [attr.data-range-end]="state === 'end' ? '' : null"
              [attr.data-in-range]="state === 'inside' ? '' : null"
              [attr.aria-pressed]="state === 'start' || state === 'end'"
              [attr.aria-disabled]="periodUnavailable(quarter.start) ? 'true' : null"
              [attr.data-unavailable]="periodUnavailable(quarter.start) ? '' : null"
              [attr.data-focused]="reached ? '' : null"
              [tabindex]="reached ? 0 : -1"
              (click)="selectPeriod(quarter.start, 'pointer', $event)"
            >
              <span data-period-name="">{{ quarter.name }}</span>
              <span data-period-detail="">{{ quarter.months }}</span>
            </button>
          }
        </div>
      }
      @default {
        <div data-part="years" data-part-years="">
          @for (year of years(); track year) {
            @if (lowest() === 'year') {
              @let first = yearStart(year);
              @let state = periodState(first);
              <button
                data-part="period"
                data-part-period=""
                type="button"
                [attr.data-selected]="state === 'start' || state === 'end' ? '' : null"
                [attr.data-range-start]="state === 'start' ? '' : null"
                [attr.data-range-end]="state === 'end' ? '' : null"
                [attr.data-in-range]="state === 'inside' ? '' : null"
                [attr.aria-pressed]="state === 'start' || state === 'end'"
                [attr.aria-disabled]="periodUnavailable(first) ? 'true' : null"
                [attr.data-unavailable]="periodUnavailable(first) ? '' : null"
                [attr.data-focused]="focused().year === year ? '' : null"
                [tabindex]="focused().year === year ? 0 : -1"
                (click)="selectPeriod(first, 'pointer', $event)"
              >
                {{ year }}
              </button>
            } @else {
              <button
                data-part="period"
                data-part-period=""
                type="button"
                [attr.data-selected]="focused().year === year ? '' : null"
                [attr.aria-pressed]="focused().year === year"
                (click)="pickYear(year, $event)"
              >
                {{ year }}
              </button>
            }
          }
        </div>
      }
    }

    <!--
      The heading is a live region: paging with a key changes nothing that
      focus lands on, so without this nothing announces the new month.
    -->
    <ng-template #monthHeader let-heading let-id="id" let-first="first" let-last="last">
      <div data-part="header" data-part-header="">
        @if (first) {
          <button
            data-part="previous"
            data-part-previous=""
            type="button"
            [attr.aria-label]="pageNames()[0]"
            [disabled]="!editable()"
            (click)="turnPage(-1, $event)"
          >
            <span slIcon directional><svg slGlyph name="chevron-right"></svg></span>
          </button>
        }
        <!-- prettier-ignore -->
        <button
          data-part="heading"
          data-part-heading=""
          type="button"
          aria-live="polite"
          [attr.id]="id"
          [disabled]="!editable() || currentView() === 'year'"
          (click)="walkUp($event)"
        >@for (part of heading; track $index) {@if (part.type === 'rest') {<span data-part="heading-rest" data-part-heading-rest="">{{ part.value }}</span>} @else {{{ part.value }}}}</button>
        @if (last) {
          <button
            data-part="next"
            data-part-next=""
            type="button"
            [attr.aria-label]="pageNames()[1]"
            [disabled]="!editable()"
            (click)="turnPage(1, $event)"
          >
            <span slIcon directional><svg slGlyph name="chevron-right"></svg></span>
          </button>
        }
      </div>
    </ng-template>

    <!-- The mark's words follow the number with no space, so the name reads "12, 2 items". -->
    <!-- prettier-ignore -->
    <ng-template #dayBody let-day>@if (layout() === 'fill') {<span
          data-part="day-number"
          data-part-day-number=""
        >{{ day.date.day }}</span>} @else {{{ day.date.day }}}@if (dayTemplate(); as template) {<span
          data-part="day-content"
          data-part-day-content=""
        ><ng-container
            [ngTemplateOutlet]="template.template"
            [ngTemplateOutletContext]="{ $implicit: day.date, state: dayState(day) }"
        /></span>}@if (markOf(day.date); as mark) {<span
          data-part="mark"
          data-part-mark=""
          [attr.data-tone]="mark.tone ?? null"
        ><span data-ui="visually-hidden" data-ui-visually-hidden="">, {{ markName(mark) }}</span></span>}</ng-template>`,
  styleUrls: [
    '../../../styles/src/calendar/calendar.css',
    '../../../styles/src/visually-hidden/visually-hidden.css',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-ui': 'calendar',
    'data-ui-calendar': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.data-view]': 'currentView()',
    '[attr.data-calendar]': 'resolvedCalendar()',
    '[attr.data-months]': 'resolvedMonths() > 1 ? resolvedMonths() : null',
    '[attr.data-layout]': "layout() === 'fill' ? 'fill' : null",
    '[attr.data-lines]': "lines() ? '' : null",
    '[attr.data-day-align]': "dayAlign() === 'start' ? 'start' : null",
    '[attr.data-today-mark]': "todayMark() === 'disc' ? 'disc' : null",
    '[attr.data-week-numbers]': "resolvedWeekNumbers() ? '' : null",
    '[attr.data-granularity]': "period() === 'day' ? null : period()",
    '[attr.data-disabled]': "disabled() === true ? '' : null",
    '[attr.data-readonly]': "readOnly() === true ? '' : null",
    '[attr.data-invalid]': "invalid() === true ? '' : null",
    '(keydown)': 'onKeyDown($event)',
  },
})
export class SlCalendar<V extends CalendarValue = CalendarValue> implements OnInit {
  /** Present means the consumer owns the value. */
  readonly value = input<V | undefined>(undefined);
  readonly defaultValue = input<CalendarValue | undefined>(undefined);
  /** The date the reader is on. Present means the consumer owns it. */
  readonly focusedDate = input<PlainDate | undefined>(undefined);
  readonly defaultFocusedDate = input<PlainDate | undefined>(undefined);

  readonly min = input<PlainDate | undefined>(undefined);
  readonly max = input<PlainDate | undefined>(undefined);
  readonly isDateUnavailable = input<((date: PlainDate) => boolean) | undefined>(undefined);
  /**
   * The days that hold nothing to choose, as the days of a month of records
   * that have none: plain text, with no button, tooltip or label of their own.
   * The arrow keys cross them. A day that is both is inert, not unavailable.
   */
  readonly isDateInert = input<((date: PlainDate) => boolean) | undefined>(undefined);

  /**
   * The days of a run that are past its limit: the band and its end are drawn
   * in the danger tone there. It refuses nothing.
   */
  readonly isDateOver = input<((date: PlainDate) => boolean) | undefined>(undefined);

  readonly selectionMode = input<CalendarSelectionMode>('single');
  readonly months = input<number | undefined, unknown>(undefined, {
    transform: (value) =>
      value === undefined || value === null ? undefined : numberAttribute(value),
  });
  /** Present means the consumer owns which grid is showing. */
  readonly view = input<CalendarView | undefined>(undefined);
  readonly defaultView = input<CalendarView | undefined>(undefined);
  /** What a choice is: a day, a week, a month, a quarter or a year. Defaults to `day`. */
  readonly granularity = input<CalendarGranularity | undefined>(undefined);

  readonly weekNumbers = input<boolean | undefined, boolean | string | undefined>(undefined, {
    transform: (value) => (value === undefined ? undefined : booleanAttribute(value)),
  });
  readonly fixedWeeks = input<boolean | undefined, boolean | string | undefined>(undefined, {
    transform: (value) => (value === undefined ? undefined : booleanAttribute(value)),
  });
  readonly outsideDays = input<CalendarOutsideDays | undefined>(undefined);
  /**
   * What falls on a day, keyed by its ISO date (`2026-09-12`): a `mark` part under the number,
   * in the given tone, and its count in the day's accessible name ("12, 2 items"). It composes
   * with every selection mode, `min`, `max` and `outsideDays`.
   */
  readonly marks = input<ReadonlyMap<string, CalendarMark> | undefined>(undefined);
  /**
   * Replaces the day's generated accessible name, for a day whose content
   * says more than a count: "October 20; 2 items, 1 open".
   */
  readonly dayLabel = input<((date: PlainDate) => string) | undefined>(undefined);
  /**
   * `cells` draws square cells of `--slotted-calendar-cell-size`; `fill` shares
   * the inline size between the seven columns and takes the row height from
   * `--slotted-calendar-day-height`, for a month view with content in its days.
   */
  readonly layout = input<'cells' | 'fill'>('cells');
  /**
   * What a day holds under its number, from an `ng-template[slCalendarDay]`
   * (`let-date`, `let-state="state"`): `slCalendarDayMarks`, `slCalendarDayValue`.
   */
  protected readonly dayTemplate = contentChild(SlCalendarDay);
  /**
   * What a tooltip says of a day, from an `ng-template[slCalendarDayTooltip]`.
   * The day itself is its trigger, by the pointer and by the keyboard focus.
   */
  private readonly dayTooltip = contentChild(SlCalendarDayTooltip);
  /**
   * The name of the page and the controls that turn it. `false` leaves them
   * out, for a page with a month control of its own: the grid is then named by
   * its caption, and `focusedDate` turns the page.
   */
  readonly header = input(true, { transform: booleanAttribute });
  /** Hairlines between the days of the `fill` layout. */
  readonly lines = input(false, { transform: booleanAttribute });
  /**
   * Where the content of a day stands in the `fill` layout. `start` puts the
   * number on the start of the first line, the figure on the end of its own and
   * the marks, written last, on the start of the last line.
   */
  readonly dayAlign = input<CalendarDayAlign>('center');
  /**
   * How the `fill` layout marks today: a `dot` under the number, or the number
   * in a `disc` of the accent solid.
   */
  readonly todayMark = input<CalendarTodayMark>('dot');

  protected tooltipOf(date: PlainDate) {
    const tooltip = this.dayTooltip();

    return !this.inert(date) && tooltip?.when()(date) === true ? tooltip : null;
  }

  protected dayState(day: CalendarDay): CalendarDayState {
    return {
      outside: day.outsideMonth,
      selected: this.chosen(day.date),
      today: this.isToday(day.date),
      unavailable: this.refused(day) && !this.inert(day.date),
    };
  }

  /** The locale that writes months and days. Unset, the language in force decides. */
  readonly locale = input<string | undefined>(undefined);
  readonly timeZone = input<string | undefined>(undefined);
  /**
   * The day it is, stated by the application: a business date, a day a server
   * answers. It is the day marked as today and the month a calendar with no
   * date opens on. Unset, the clock answers in `timeZone`.
   */
  readonly today = input<PlainDate | undefined>(undefined);
  readonly firstDayOfWeek = input<number | undefined, unknown>(undefined, {
    transform: (value) =>
      value === undefined || value === null ? undefined : numberAttribute(value),
  });
  readonly calendar = input<CalendarCalendar | undefined>(undefined);

  readonly disabled = input<boolean | undefined, boolean | string | undefined>(undefined, {
    transform: (value) => (value === undefined ? undefined : booleanAttribute(value)),
  });
  readonly readOnly = input<boolean | undefined, boolean | string | undefined>(undefined, {
    transform: (value) => (value === undefined ? undefined : booleanAttribute(value)),
  });
  readonly invalid = input<boolean | undefined, boolean | string | undefined>(undefined, {
    transform: (value) => (value === undefined ? undefined : booleanAttribute(value)),
  });

  /**
   * Words laid over the catalog of the language in force, key by key: the
   * names of the previous and next triggers.
   */
  readonly messages = input<PartialMessages<CalendarMessages> | undefined>(undefined);

  readonly valueChange = output<V>();
  /** Asked before the value moves, with the reason and the event. Can be cancelled. */
  readonly valueChangeRequest = output<ChangeRequest<CalendarValue>>();
  readonly focusedDateChange = output<PlainDate>();
  /** Asked before the date the keyboard is on moves, with the reason and the event. Can be cancelled. */
  readonly focusedDateChangeRequest = output<ChangeRequest<PlainDate>>();
  readonly viewChange = output<CalendarView>();
  /** Asked before the view moves, with the reason and the event. Can be cancelled. */
  readonly viewChangeRequest = output<ChangeRequest<CalendarView>>();
  /**
   * The pending end of an open run: the day under the pointer, or the focused
   * day when no pointer is over the grid, and `null` while no run is open. A
   * fact the grid states rather than a value the consumer owns, which is why
   * it is an output and not a model — `date-range-picker` reads it to say how
   * long the run would be.
   */
  readonly previewChange = output<PlainDate | null>();
  /**
   * The first month on screen, which is not the month the reader is on: two
   * months hold their page while the reader moves between them. A fact the
   * grid states, for a month control beside it.
   */
  readonly pageChange = output<PlainYearMonth>();

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private readonly defaults = injectCalendarDefaults();
  private readonly appLocale = injectLocale();
  /** The family's words in the language in force, with this calendar's `messages` laid over them. */
  readonly t = injectMessages(calendarMessages, this.messages);

  protected markOf(date: PlainDate): CalendarMark | undefined {
    return this.marks()?.get(toISODate(date));
  }

  protected markName(mark: CalendarMark): string {
    return mark.count === undefined ? this.t('marked') : this.t('markCount', { count: mark.count });
  }

  protected readonly headingId = `sl-calendar-${String((sequence += 1))}`;

  private readonly ownValue = linkedSignal({
    source: this.value,
    computation: (): CalendarValue => null,
  });
  /** A bound date taken back leaves the reader on it. */
  private readonly ownFocused = linkedSignal<PlainDate | undefined, PlainDate>({
    source: this.focusedDate,
    computation: (_, previous) => previous?.source ?? plainDate(2026, 1, 1),
  });
  private readonly ownView = signal<CalendarView>('day');
  /**
   * The first month on screen, which is **not** the month the reader is on.
   *
   * Drawing two months from the focused date meant that choosing a day in the
   * second one scrolled the pair: a reader looking at June and July who chose
   * 9 June was shown July and August, with half of what they had just chosen
   * off screen. The page moves only when the reader leaves it.
   */
  private readonly page = signal<{ year: number; month: number }>({ year: 2026, month: 1 });
  private readonly clockToday = signal<PlainDate | null>(null);
  /* A day the application states is known on the server as well. */
  private readonly currentToday = computed(
    () => this.today() ?? this.defaults.today ?? this.clockToday(),
  );
  /** Focus is only moved into the DOM after a key, never on a render. */
  private restoreFocus = false;

  protected readonly held = computed<CalendarValue>(() => this.value() ?? this.ownValue());
  protected readonly focused = computed(() => this.focusedDate() ?? this.ownFocused());
  protected readonly period = computed(() => this.granularity() ?? 'day');
  private readonly weekly = computed(() => this.period() === 'week');
  /**
   * Under `month`, `quarter` or `year` the grid of that period is where a
   * choice is made: the calendar opens there and never goes below it, so a
   * lower view asked for is read as that grid.
   */
  protected readonly lowest = computed(() => lowestView(this.period()));
  /** Which grid is showing. Public, so a template reaches it through `exportAs`. */
  readonly currentView = computed(() => viewWithin(this.view() ?? this.ownView(), this.lowest()));

  protected readonly resolvedMonths = computed(() =>
    Math.max(1, this.months() ?? this.defaults.months),
  );
  /** A week picker numbers its weeks unless told otherwise. */
  protected readonly resolvedWeekNumbers = computed(
    () => this.weekNumbers() ?? (this.weekly() || this.defaults.weekNumbers),
  );
  protected readonly resolvedFixedWeeks = computed(
    () => this.fixedWeeks() ?? this.defaults.fixedWeeks,
  );
  /**
   * One month draws the days either side of it, because a week that starts on
   * the 30th of the month before has to say what that cell is. Two months
   * cannot: September's grid ends with the first three days of October and
   * October's begins with the last four of September, so a range across the
   * boundary is painted twice and a reader sees an interval twice as long as
   * the one chosen. Every surveyed multi-month calendar hides them, and so
   * does this one — until the consumer says otherwise, on the instance or on
   * the provider.
   */
  protected readonly resolvedOutsideDays = computed(
    () =>
      this.outsideDays() ??
      this.defaults.outsideDays ??
      (this.resolvedMonths() > 1 ? 'hidden' : 'shown'),
  );
  protected readonly resolvedCalendar = computed(() => this.calendar() ?? this.defaults.calendar);
  protected readonly editable = computed(
    () => this.disabled() !== true && this.readOnly() !== true,
  );

  protected readonly format = computed(() =>
    createDateFormat({
      locale: this.locale() ?? this.appLocale(),
      firstDayOfWeek: this.firstDayOfWeek() ?? this.defaults.firstDayOfWeek,
    }),
  );

  /** The locale's week, starting where the consumer says when it says so. */
  private readonly weekRules = computed(() =>
    weekRulesOf(this.format().locale, this.format().firstDayOfWeek),
  );

  protected readonly weekdayLong = computed(() => this.format().weekdayNames('long'));
  protected readonly weekdayNames = computed(() =>
    this.format().weekdayNames(this.layout() === 'fill' ? 'short' : 'narrow'),
  );
  protected readonly monthNames = computed(() => this.format().monthNames('long'));
  /** Each paging button is named for the step it takes in the view showing. */
  protected readonly pageNames = computed(() => {
    const view = this.currentView();
    if (view === 'day') return [this.t('previousMonth'), this.t('nextMonth')];
    if (view === 'month' || view === 'quarter') return [this.t('previousYear'), this.t('nextYear')];
    return [this.t('previousYears'), this.t('nextYears')];
  });
  protected readonly years = computed(() => yearPage(this.focused().year, YEAR_PAGE));
  protected readonly shownMonths = computed(() =>
    visibleMonths(this.page(), this.resolvedMonths()),
  );

  /** The four quarters of the focused year, each with its name and the months it holds. */
  protected readonly quarters = computed(() => {
    const year = this.focused().year;
    const months = new Intl.DateTimeFormat(this.format().locale, {
      month: 'short',
      timeZone: 'UTC',
    });

    return [1, 2, 3, 4].map((quarter) => {
      const start = quarterStart({ year, quarter });
      const span = plainSpaces(months.formatRange(utc(start), utc(quarterEnd({ year, quarter }))));

      return {
        quarter,
        start,
        months: span,
        name: this.t('quarter', { quarter }),
        label: this.t('quarterName', { quarter, year: String(year), months: span }),
      };
    });
  });
  protected readonly focusedQuarter = computed(() => yearQuarterOf(this.focused()).quarter);

  /** The year of the month or quarter view, or the page of years. */
  protected readonly periodHeading = computed((): MonthYearPart[] => {
    const focused = this.focused();
    const years = yearPage(focused.year, YEAR_PAGE);
    const value =
      this.currentView() !== 'year'
        ? String(focused.year)
        : `${String(years[0] ?? focused.year)} – ${String(years.at(-1) ?? focused.year)}`;

    return [{ type: 'month', value }];
  });

  constructor() {
    /**
     * The page follows the reader, and only when the reader has left it.
     * Written as an effect rather than inside the request, so a consumer who
     * owns `focusedDate` and moves it from outside is followed too.
     */
    /* The pending end, reported once per change and never while it is the
       same day: a pointer crossing a cell twice is one fact, not two. */
    let reported: PlainDate | null = null;
    let reportedPage: PlainYearMonth | null = null;
    effect(() => {
      const page = this.page();
      if (reportedPage?.year === page.year && reportedPage.month === page.month) return;
      reportedPage = page;
      this.pageChange.emit(page);
    });
    effect(() => {
      const end = this.previewEnd();
      if (isSameDate(reported, end)) return;
      reported = end;
      this.previewChange.emit(end);
    });

    effect(() => {
      const focused = this.focused();
      const held = this.page();
      const span = this.resolvedMonths();
      const start = held.year * 12 + (held.month - 1);
      const wanted = focused.year * 12 + (focused.month - 1);
      if (wanted >= start && wanted < start + span) return;
      /* Outside the span: the page moves by whole pages, so a reader stepping
         past the edge lands where the arrows would have taken them. */
      const moved = start + Math.floor((wanted - start) / span) * span;
      this.page.set({ year: Math.floor(moved / 12), month: (moved % 12) + 1 });
    });
  }

  ngOnInit() {
    this.ownValue.set(this.defaultValue() ?? null);
    this.ownView.set(this.defaultView() ?? this.lowest());
    this.clockToday.set(todayIn(this.timeZone() ?? this.defaults.timeZone));
    const start = this.startingDate();
    this.ownFocused.set(start);
    this.page.set({ year: start.year, month: start.month });
  }

  /** Puts focus on the cell holding the roving tab stop. */
  focus() {
    this.element
      .querySelector<HTMLElement>(
        '[data-part="day"][tabindex="0"], [data-part="period"][tabindex="0"]',
      )
      ?.focus();
  }

  /** Moves the reader to a date, paging the grid to reach it. */
  focusDate(date: PlainDate) {
    this.requestFocused(date, 'programmatic', undefined);
  }

  /** The date, the run or the set the calendar holds. */
  readonly selection = computed(() => this.held());

  protected captionOf(month: { year: number; month: number }) {
    return this.format().monthYear(plainDate(month.year, month.month, 1));
  }

  protected weeksOf(month: { year: number; month: number }): CalendarWeek[] {
    return monthGrid({
      ...month,
      firstDayOfWeek: this.format().firstDayOfWeek,
      fixedWeeks: this.resolvedFixedWeeks(),
      ...(this.weekly() ? { weekRules: this.weekRules() } : {}),
    });
  }

  protected inert(date: PlainDate): boolean {
    return this.isDateInert()?.(date) === true;
  }

  protected unavailable(date: PlainDate): boolean {
    if (this.inert(date)) return false;
    if (!isDateInRange(date, this.min(), this.max())) return true;
    return this.isDateUnavailable()?.(date) === true;
  }

  /** Whether the cell carries a day at all, or stands empty to fill the row. */
  protected drawn(day: CalendarDay): boolean {
    return !(day.outsideMonth && this.resolvedOutsideDays() === 'hidden');
  }

  /**
   * Unavailable, inert, or an outside day the axis says may not be chosen. The
   * grid already knows which month a day belongs to, and asking the first
   * shown month instead refused every day of the second one in a pair.
   */
  protected refused(day: CalendarDay): boolean {
    if (this.inert(day.date) || this.unavailable(day.date)) return true;
    return day.outsideMonth && this.resolvedOutsideDays() === 'shown';
  }

  protected chosen(date: PlainDate): boolean {
    return isSelected(date, this.drawnValue());
  }

  /** A chosen week is drawn as the run of its days. */
  private readonly drawnValue = computed((): CalendarValue => {
    const held = this.held();
    if (!this.weekly() || held === null || Array.isArray(held) || isRange(held)) return held;
    return periodSpan(held, 'week', this.weekRules());
  });

  /**
   * The day under the pointer, held only to name the pending end of an open
   * run. It never moves the roving focus: a pointer crossing the grid is not
   * the reader choosing where they are.
   */
  protected readonly hovered = signal<PlainDate | null>(null);

  /**
   * The run as it would close on the pending end, in whole weeks in a week
   * picker; `null` while no run is open. One week to choose draws no pending
   * run: the row under the pointer is drawn by the stylesheet.
   */
  private readonly pending = computed((): DateRange | null => {
    if (this.selectionMode() !== 'range' || !this.editable()) return null;
    const run = previewRun(this.held(), this.hovered() ?? this.focused());
    if (run === null || !this.weekly()) return run;
    return snapToPeriods(run, 'week', this.weekRules()) as DateRange;
  });

  private readonly previewEnd = computed(() => {
    const pending = this.pending();
    const held = this.held();
    if (pending === null) return null;
    return isRange(held) && held.start !== null && isSameDate(pending.start, held.start)
      ? pending.end
      : pending.start;
  });

  protected rangeState(date: PlainDate) {
    return rangeStateOf(date, this.pending() ?? this.drawnValue());
  }

  /** Every cell of the pending band is a proposal except the start the reader chose. */
  protected proposed(date: PlainDate): boolean {
    return this.pending() !== null && this.rangeState(date) !== null && !this.chosen(date);
  }

  protected isToday(date: PlainDate): boolean {
    const today = this.currentToday();
    return today !== null && isSameDate(date, today);
  }

  protected tabIndexOf(date: PlainDate): number {
    return isSameDate(date, this.focused()) && this.editable() ? 0 : -1;
  }

  protected select(date: PlainDate, reason: ChangeReason, source: Event | undefined) {
    if (!this.editable() || this.inert(date) || this.unavailable(date)) return;
    const next = nextValue(date, this.held(), this.selectionMode());
    /* A day pressed in a week picker chooses the week it falls in. */
    this.requestValue(
      this.weekly() ? snapToPeriods(next, 'week', this.weekRules()) : next,
      reason,
      source,
    );
    this.requestFocused(date, reason, source);
  }

  /** The name of a month in pieces, the year apart from it. */
  protected headingOf(month: { year: number; month: number }): readonly MonthYearPart[] {
    return this.format().monthYearParts(plainDate(month.year, month.month, 1));
  }

  protected over(date: PlainDate): boolean {
    return this.rangeState(date) !== null && this.isDateOver()?.(date) === true;
  }

  protected weekend(date: PlainDate): boolean {
    return this.format().weekend.includes(dayOfWeek(date));
  }

  protected weekChoice(): boolean {
    return this.editable() && (this.weekly() || this.selectionMode() === 'range');
  }

  /** A week number's name: the week and its days in a week picker, the choice of it in a range. */
  protected weekName(week: CalendarWeek): string {
    if (!this.weekly()) return this.t('chooseWeek', { week: week.weekNumber });
    return this.t(
      'weekDescription',
      weekSpan(week.days[0]!.date, this.weekRules(), this.format().locale),
    );
  }

  /** A press on a week number: the week whole, in a week picker or a range. */
  protected pressWeek(week: CalendarWeek, source: Event) {
    /* The week's first day inside the month shown, so the page stays where it is. */
    const day = week.days.find((candidate) => !candidate.outsideMonth) ?? week.days[0]!;
    if (this.weekly()) this.select(day.date, 'pointer', source);
    else this.selectWeek(week, source);
  }

  /** A press on a week number in a range, which chooses the week whole, inside the bounds. */
  private selectWeek(week: CalendarWeek, source: Event) {
    const days = week.days.map((day) => day.date);
    const start = clampDate(days[0]!, this.min(), this.max());
    const end = clampDate(days.at(-1)!, this.min(), this.max());
    this.requestValue({ start, end }, 'pointer', source);
    this.requestFocused(start, 'pointer', source);
  }

  /** A month cell's name: the month and the year, which the cell alone does not say. */
  protected monthLabel(month: number): string {
    return this.format().monthYear(plainDate(this.focused().year, month, 1));
  }

  protected monthStart(month: number): PlainDate {
    return plainDate(this.focused().year, month, 1);
  }

  protected yearStart(year: number): PlainDate {
    return plainDate(year, 1, 1);
  }

  /** One date held is a run of one: the period it falls in is the one marked as chosen. */
  private readonly heldRun = computed(() => {
    const held = this.held();
    if (held === null || Array.isArray(held)) return null;
    return isRange(held) ? held : { start: held, end: held };
  });

  /** Where the period a cell starts stands in the value. */
  protected periodState(first: PlainDate): PeriodState {
    const view = this.currentView();
    if (view === 'day') return null;
    return periodStateOf(first, this.heldRun(), view, this.weekRules());
  }

  /**
   * A month, a quarter or a year the bounds leave no day of. The bounds are
   * days, so a period is refused only when it ends before `min` or starts
   * after `max`; a period `min` falls inside is still one the reader may choose.
   */
  protected periodUnavailable(first: PlainDate): boolean {
    const view = this.currentView();
    const end = view === 'day' ? first : periodSpan(first, view, this.weekRules()).end;
    const min = this.min();
    const max = this.max();
    return (
      (min !== undefined && compareDate(end, min) < 0) ||
      (max !== undefined && compareDate(first, max) > 0)
    );
  }

  /**
   * A month, a quarter or a year cell chooses the period's first day, or, in
   * a range, one end of a run of whole periods.
   */
  protected selectPeriod(date: PlainDate, reason: ChangeReason, source: Event | undefined) {
    const view = this.currentView();
    if (!this.editable() || view === 'day' || this.periodUnavailable(date)) return;
    this.requestValue(
      snapToPeriods(nextValue(date, this.held(), this.selectionMode()), view, this.weekRules()),
      reason,
      source,
    );
    this.requestFocused(date, reason, source);
  }

  /** The reader moves with the page rather than staying behind it. */
  protected turnPage(direction: 1 | -1, source: Event) {
    const focused = this.focused();
    if (this.currentView() === 'day') {
      this.requestFocused(
        stepMonth(focused, direction * this.resolvedMonths()).date,
        'pointer',
        source,
      );
      return;
    }
    const step = this.currentView() === 'year' ? direction * YEAR_PAGE : direction;
    this.requestFocused(stepYear(focused, step).date, 'pointer', source);
  }

  protected walkUp(source: Event) {
    this.requestView(this.currentView() === 'day' ? 'month' : 'year', 'pointer', source);
  }

  protected pickMonth(month: number, source: Event) {
    this.requestFocused({ ...this.focused(), month, day: 1 }, 'pointer', source);
    this.requestView('day', 'pointer', source);
  }

  /** A year walks down to its months, or to its quarters where a quarter is the choice. */
  protected pickYear(year: number, source: Event) {
    this.requestFocused({ ...this.focused(), year, day: 1 }, 'pointer', source);
    this.requestView(WALKS_TO[this.period()] ?? 'year', 'pointer', source);
  }

  protected onKeyDown(event: KeyboardEvent) {
    const rtl = getComputedStyle(this.element).direction === 'rtl';
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const backward = rtl ? 'ArrowRight' : 'ArrowLeft';
    const focused = this.focused();
    const first = this.format().firstDayOfWeek;

    /**
     * A key the grid acted on is the grid's, and nothing above it sees it.
     * An application that binds a bare key guards it with "is the target an
     * editable element", and a `td` is not one — so the arrows a reader walks
     * a month with would fire every shortcut on the page.
     */
    const consume = () => {
      event.preventDefault();
      event.stopPropagation();
    };

    const move = (next: PlainDate) => {
      consume();
      this.requestFocused(next, 'keyboard', event);
    };

    /**
     * The months of a year, as a grid of three columns: the arrows move one
     * month or one row, Home and End reach January and December, the page
     * keys move a year, and Enter or Space chooses. Escape is left alone, so
     * the surface above the calendar may close on it.
     */
    const view = this.currentView();
    if (this.lowest() === 'month' && view === 'month') {
      const toMonth = (delta: number) => {
        const index = focused.year * 12 + (focused.month - 1) + delta;
        return plainDate(Math.floor(index / 12), (index % 12) + 1, 1);
      };
      switch (event.key) {
        case forward:
          return move(toMonth(1));
        case backward:
          return move(toMonth(-1));
        case 'ArrowUp':
          return move(toMonth(-3));
        case 'ArrowDown':
          return move(toMonth(3));
        case 'Home':
          return move(plainDate(focused.year, 1, 1));
        case 'End':
          return move(plainDate(focused.year, 12, 1));
        case 'PageUp':
          return move(toMonth(-12));
        case 'PageDown':
          return move(toMonth(12));
        case 'Enter':
        case ' ':
          consume();
          this.selectPeriod(plainDate(focused.year, focused.month, 1), 'keyboard', event);
          return;
        default:
          break;
      }
    }

    /* The quarters, and the years where a year is the choice, keep the months' keyboard. */
    if (view === this.lowest() && (view === 'quarter' || view === 'year')) {
      const answer = periodKey(view, {
        key: event.key,
        forward,
        backward,
        focused,
        page: yearPage(focused.year, YEAR_PAGE),
      });
      if (answer === null) return;
      if ('move' in answer) return move(answer.move);

      consume();
      const first =
        view === 'quarter' ? quarterStart(yearQuarterOf(focused)) : plainDate(focused.year, 1, 1);
      this.selectPeriod(first, 'keyboard', event);
      return;
    }

    switch (event.key) {
      case forward:
        return move(addDays(focused, 1));
      case backward:
        return move(addDays(focused, -1));
      case 'ArrowUp':
        return move(addDays(focused, -7));
      case 'ArrowDown':
        return move(addDays(focused, 7));
      case 'Home':
        return move(startOfWeek(focused, first));
      case 'End':
        return move(endOfWeek(focused, first));
      case 'PageUp':
        return move(event.shiftKey ? stepYear(focused, -1).date : stepMonth(focused, -1).date);
      case 'PageDown':
        return move(event.shiftKey ? stepYear(focused, 1).date : stepMonth(focused, 1).date);
      case 'Enter':
      case ' ':
        consume();
        this.select(focused, 'keyboard', event);
        return;
      case 'Escape':
        /* The view closes before the surface does, which is the staging
           `dismissable-layer` asks a family to do: the key is simply not
           passed on, and no layer is asked to close. */
        /* In the day view the key is left alone, so a surface above the
           calendar may still close on it. */
        if (view === this.lowest()) return;
        consume();
        this.requestView(
          view === 'year' ? viewWithin('month', this.lowest()) : this.lowest(),
          'escape',
          event,
        );
        return;
      default:
        return;
    }
  }

  /**
   * The first date the reader is put on: what a consumer said, then the value
   * it holds, then today: stated, or the clock's. A calendar that opened on an arbitrary month would
   * make the reader page to now before doing anything at all.
   */
  private startingDate(): PlainDate {
    const stated = this.defaultFocusedDate() ?? this.focusedDate();
    if (stated !== undefined) return stated;
    const held = this.defaultValue() ?? this.value() ?? null;
    if (held !== null) {
      if (Array.isArray(held)) {
        const first = held[0];
        if (first !== undefined) return first;
      } else if ('start' in held) {
        if (held.start !== null) return held.start;
      } else {
        return held;
      }
    }
    return clampDate(this.currentToday() ?? plainDate(2026, 1, 1), this.min(), this.max());
  }

  private requestView(next: CalendarView, reason: 'pointer' | 'escape', source: Event) {
    const state = createControllable<CalendarView>({
      controlled: this.view(),
      initial: this.currentView(),
      onRequest: (request) => this.viewChangeRequest.emit(request),
      onChange: (view) => this.viewChange.emit(view),
    });
    if (state.request(next, reason, source)) this.ownView.set(next);
  }

  private requestValue(next: CalendarValue, reason: ChangeReason, source: Event | undefined) {
    const state = createControllable<CalendarValue>({
      controlled: this.value(),
      initial: this.held(),
      equals: isSameValue,
      onRequest: (request) => this.valueChangeRequest.emit(request),
      onChange: (value) => this.valueChange.emit(value as V),
    });
    if (state.request(next, reason, source)) this.ownValue.set(next);
  }

  private requestFocused(next: PlainDate, reason: ChangeReason, source: Event | undefined) {
    const bounded = clampDate(next, this.min(), this.max());
    const state = createControllable<PlainDate>({
      controlled: this.focusedDate(),
      initial: this.focused(),
      equals: (a, b) => isSameDate(a, b),
      onRequest: (request) => this.focusedDateChangeRequest.emit(request),
      onChange: (value) => this.focusedDateChange.emit(value),
    });
    this.restoreFocus = reason === 'keyboard';
    if (state.request(bounded, reason, source)) this.ownFocused.set(bounded);
    if (this.restoreFocus) this.followFocus();
  }

  /**
   * Focus follows a key onto the cell that holds the roving tab stop, once the
   * page holding it is rendered.
   *
   * A key that crosses the month edge lands on the old page's trailing day
   * first, and the page follows one render later. Focused before that, the
   * cell was replaced under the reader and focus fell to the document — which
   * a consumer owning `focusedDate` met on every crossing. Focus is moved only
   * while it is still in the calendar or was lost to the document, so a
   * consumer that refused the move never has focus taken from elsewhere.
   */
  private followFocus() {
    afterNextRender(
      () => {
        if (!this.restoreFocus) return;
        const active = this.element.ownerDocument.activeElement;
        const lost = active === null || active === this.element.ownerDocument.body;
        if (!lost && !this.element.contains(active)) {
          this.restoreFocus = false;
          return;
        }
        const stop = this.element.querySelector<HTMLElement>(
          '[data-part="cell"]:not([data-outside-month]) [data-part="day"][tabindex="0"], [data-part="period"][tabindex="0"]',
        );
        if (stop !== null) {
          this.restoreFocus = false;
          stop.focus();
          return;
        }
        if (this.element.querySelector('[data-part="day"][tabindex="0"]') === null) {
          this.restoreFocus = false;
          return;
        }
        this.followFocus();
      },
      { injector: this.injector },
    );
  }
}

function utc(date: PlainDate) {
  return new Date(Date.UTC(date.year, date.month - 1, date.day));
}
