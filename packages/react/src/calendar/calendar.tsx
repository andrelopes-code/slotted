import { keyedProps } from '@slotted/core/selector-key';
import '@slotted/styles/calendar/calendar.css';
import '@slotted/styles/visually-hidden/visually-hidden.css';

import {
  addDays,
  clampDate,
  compareDate,
  createDateFormat,
  endOfWeek,
  isDateInRange,
  isSameDate,
  plainDate,
  quarterEnd,
  startOfWeek,
  stepMonth,
  stepYear,
  visibleMonths,
  weekRulesOf,
  weekSpan,
  yearPage,
  yearQuarterOf,
} from '@slotted/core/date';
import type { CalendarWeek, MonthYearPart, PlainDate, PlainYearMonth } from '@slotted/core/date';
import { calendarMessages } from '@slotted/core/i18n';
import { createControllable } from '@slotted/core/state';
import {
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react';

import { useLocale, useMessages } from '../i18n';
import { useCalendarDefaults } from './calendar-defaults';
import { CalendarHeader } from './calendar-header';
import { CalendarMonthTable } from './calendar-month-table';
import { periodKey } from './calendar-period-keys';
import { periodSpan, snapToPeriods } from './calendar-period-span';
import { CalendarPeriods } from './calendar-periods';
import type { PeriodState } from './calendar-quarters';
import { isRange, isSameValue, nextValue, previewRun } from './calendar-selection';
import type {
  CalendarProps,
  CalendarRootProps,
  CalendarValue,
  CalendarView,
  DateRange,
} from './calendar.types';
import { useClockToday } from './use-clock-today';

/** The month and year views are drawn three across; a week is seven. */
const VIEW_COLUMNS: Record<CalendarView, number> = { day: 7, month: 3, quarter: 2, year: 3 };
/** How many years one page of the year view holds. */
const YEAR_PAGE = 12;

/**
 * A month grid, and the two pages above it.
 *
 * **It is a real `table` with the `grid` role on it.** The APG's own note is
 * why nothing here writes `row`, `columnheader` or `gridcell`: those are
 * implied by `tr`, `th` and `td`, and writing them again would duplicate
 * semantics the platform already gives.
 *
 * **The date the reader is on and the date the reader has chosen are two
 * values.** Every surveyed implementation holds both; three of the seven let a
 * consumer own the second one, and so does this — `focusedDate` is a mutable
 * capability with a model of its own, because a product that pages a calendar
 * from outside it has nowhere else to say so.
 *
 * **A date the predicate refuses stays reachable.** It carries `aria-disabled`
 * rather than being taken out of the grid, so a reader can arrow onto it, hear
 * why it is out, and arrow past it.
 *
 * **Nothing is withdrawn when the box is narrow.** The cell is the room there
 * is divided by the columns there are, bounded by the control height above and
 * the WCAG minimum below, and a month that no longer fits beside another wraps
 * under it. A calendar with a day missing is not a calendar.
 */
export function Calendar({
  calendar,
  className,
  defaultFocusedDate,
  defaultValue,
  defaultView,
  disabled,
  firstDayOfWeek,
  fixedWeeks,
  focusedDate,
  granularity,
  header = true,
  dayAlign = 'center',
  dayLabel,
  invalid,
  isDateInert,
  isDateOver,
  isDateUnavailable,
  layout = 'cells',
  lines = false,
  locale,
  max,
  min,
  messages,
  months,
  onFocusedDateChange,
  onKeyDown,
  onPageChange,
  onPreviewChange,
  onValueChange,
  onViewChange,
  marks,
  outsideDays,
  readOnly,
  ref,
  render,
  renderDay,
  renderDayTooltip,
  selectionMode = 'single',
  style,
  timeZone,
  today: todayProp,
  todayMark = 'dot',
  value,
  view,
  weekNumbers,
  ...nativeProps
}: CalendarProps) {
  const defaults = useCalendarDefaults();
  const appLocale = useLocale();
  const t = useMessages(calendarMessages, messages);
  const rootRef = useRef<HTMLElement | null>(null);
  const headingId = useId();

  const resolvedLocale = locale ?? appLocale;
  const resolvedFirstDay = firstDayOfWeek ?? defaults.firstDayOfWeek;
  const resolvedTimeZone = timeZone ?? defaults.timeZone;
  const resolvedMonths = Math.max(1, months ?? defaults.months);
  const period = granularity ?? 'day';
  const weekly = period === 'week';
  /* A week picker numbers its rows, since the number is what it chooses. */
  const resolvedWeekNumbers = weekNumbers ?? (weekly || defaults.weekNumbers);
  const resolvedFixedWeeks = fixedWeeks ?? defaults.fixedWeeks;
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
  const resolvedOutsideDays =
    outsideDays ?? defaults.outsideDays ?? (resolvedMonths > 1 ? 'hidden' : 'shown');
  const resolvedCalendar = calendar ?? defaults.calendar;
  const editable = disabled !== true && readOnly !== true;

  const format = useMemo(
    () => createDateFormat({ locale: resolvedLocale, firstDayOfWeek: resolvedFirstDay }),
    [resolvedFirstDay, resolvedLocale],
  );

  /* Which day it is: unknown in the markup a server writes (`useClockToday`). */
  const clockToday = useClockToday(resolvedTimeZone);
  /* A day the application states is known on the server as well. */
  const statedToday = todayProp ?? defaults.today;
  const today = statedToday ?? clockToday;

  const [ownValue, setOwnValue] = useState<CalendarValue>(defaultValue ?? null);
  const held = value ?? ownValue;

  /**
   * The date the first page opens on: the one stated, else the first date held
   * — controlled or not — else today: the day the application states, or the
   * clock's once the effect below resolves it. A
   * controlled `value` counts: a date picker hands its calendar the value
   * rather than a default, and opened on today's month it showed a page that
   * did not hold the chosen date.
   */
  const heldAtStart = defaultValue ?? value ?? null;
  const firstHeld =
    heldAtStart === null
      ? null
      : Array.isArray(heldAtStart)
        ? (heldAtStart[0] ?? null)
        : 'start' in heldAtStart
          ? heldAtStart.start
          : heldAtStart;
  const anchored =
    defaultFocusedDate !== undefined || focusedDate !== undefined || firstHeld !== null;
  const anchor =
    defaultFocusedDate ??
    focusedDate ??
    firstHeld ??
    (statedToday === undefined ? plainDate(2026, 1, 1) : clampDate(statedToday, min, max));
  /* A calendar mounted after the page loaded knows the clock's day at once:
     it opens there, and no later page change replaces the grid under focus. */
  const opening =
    anchored || statedToday !== undefined || clockToday === null
      ? anchor
      : clampDate(clockToday, min, max);

  const [ownFocused, setOwnFocused] = useState<PlainDate>(opening);
  const focused = focusedDate ?? ownFocused;
  /** The focus is only moved into the DOM after a key, never on a render. */
  /* The focus a key or `focusDate` owes the tab stop, with the options it lands with. */
  const shouldRestoreFocus = useRef<FocusOptions | null>(null);

  /**
   * Under `granularity` `month`, `quarter` or `year` the grid of that period is
   * where a choice is made: the calendar opens there and never goes below it,
   * so a lower view asked for is read as that grid. A quarter is reached from
   * the years and leads to nothing below; the months are not on its way.
   */
  const monthly = period === 'month';
  const lowest: CalendarView = period === 'day' || weekly ? 'day' : period;
  const [ownView, setOwnView] = useState<CalendarView>(defaultView ?? lowest);
  const currentView = viewWithin(view ?? ownView, lowest);
  /* The week's rules number the rows and decide where a chosen week starts. */
  const weekRules = useMemo(
    () => weekRulesOf(resolvedLocale, format.firstDayOfWeek),
    [format.firstDayOfWeek, resolvedLocale],
  );

  /**
   * The day under the pointer, held only to name the pending end of an open
   * run. It never moves the roving focus: a pointer crossing the grid is not
   * the reader choosing where they are.
   */
  const [hovered, setHovered] = useState<PlainDate | null>(null);
  const pending = editable ? pendingRun() : null;
  const previewEnd =
    pending === null
      ? null
      : isRange(held) && held.start !== null && isSameDate(pending.start, held.start)
        ? pending.end
        : pending.start;
  const reported = useRef<PlainDate | null>(null);
  useEffect(() => {
    if (isSameDate(reported.current, previewEnd)) return;
    reported.current = previewEnd;
    onPreviewChange?.(previewEnd);
  }, [onPreviewChange, previewEnd]);

  /**
   * The first month on screen, which is **not** the month the reader is on.
   *
   * Drawing two months from the focused date meant that choosing a day in the
   * second one scrolled the pair: a reader looking at June and July who chose
   * 9 June was shown July and August, with half of what they had just chosen
   * off screen. The page moves only when the reader leaves it — which is what
   * every surveyed implementation does and what `pageBehavior` is named for.
   */
  const [page, setPage] = useState<{ year: number; month: number }>(() => ({
    year: opening.year,
    month: opening.month,
  }));

  const pageFor = useCallback(
    (date: PlainDate, from: { year: number; month: number }) => {
      const held = from.year * 12 + (from.month - 1);
      const wanted = date.year * 12 + (date.month - 1);
      if (wanted >= held && wanted < held + resolvedMonths) return from;
      /* Outside the span: the page moves to hold the date, and it moves by
         whole pages so a reader stepping past the edge lands where the arrows
         would have taken them. */
      const steps = Math.floor((wanted - held) / resolvedMonths);
      const start = held + steps * resolvedMonths;
      return { year: Math.floor(start / 12), month: (start % 12) + 1 };
    },
    [resolvedMonths],
  );

  const reportedPage = useRef<PlainYearMonth | null>(null);
  useEffect(() => {
    const last = reportedPage.current;
    if (last !== null && last.year === page.year && last.month === page.month) return;
    reportedPage.current = page;
    onPageChange?.(page);
  }, [onPageChange, page]);

  /* The reader's first calendar opens on today rather than on an arbitrary
     month, and only while nobody has said otherwise. */
  useEffect(() => {
    if (clockToday === null || anchored || statedToday !== undefined) return;
    const start = clampDate(clockToday, min, max);
    setOwnFocused((previous) => (isSameDate(previous, anchor) ? start : previous));
    /* The page starts on today's month, as it would on a stated date. Left to
       follow focus from the placeholder month, two months paged in whole pages
       from January and opened in October on September and October. */
    setPage((held) =>
      held.year === anchor.year && held.month === anchor.month
        ? { year: start.year, month: start.month }
        : held,
    );
    /* Only on the first resolution of today: the anchor and the bounds are
       read once, and a later change to either is the consumer's to apply. */
  }, [clockToday]);

  const requestValue = useCallback(
    (next: CalendarValue, reason: 'pointer' | 'keyboard' | 'clear', source: unknown) => {
      const state = createControllable<CalendarValue>({
        controlled: value,
        initial: held,
        equals: isSameValue,
        onRequest: (request) => onValueChange?.(request.value, request),
      });
      if (state.request(next, reason, source)) setOwnValue(next);
    },
    [held, onValueChange, value],
  );

  const requestFocused = useCallback(
    (
      next: PlainDate,
      reason: 'pointer' | 'keyboard',
      source: unknown,
      focusOptions: FocusOptions = {},
    ) => {
      const bounded = clampDate(next, min, max);
      const state = createControllable<PlainDate>({
        controlled: focusedDate,
        initial: focused,
        equals: (a, b) => isSameDate(a, b),
        onRequest: (request) => onFocusedDateChange?.(request.value, request),
      });
      shouldRestoreFocus.current = reason === 'keyboard' ? focusOptions : null;
      if (state.request(bounded, reason, source)) setOwnFocused(bounded);
    },
    [focused, focusedDate, max, min, onFocusedDateChange],
  );

  /**
   * The page follows the reader, and only when the reader has left it. Written
   * here rather than inside the request, so a consumer who owns `focusedDate`
   * and moves it from outside is followed too.
   */
  useEffect(() => {
    setPage((held) => pageFor(focused, held));
  }, [focused, pageFor]);

  const requestView = useCallback(
    (next: CalendarView, reason: 'pointer' | 'escape', source: unknown) => {
      const state = createControllable<CalendarView>({
        controlled: view,
        initial: currentView,
        onRequest: (request) => onViewChange?.(request.value, request),
      });
      if (state.request(next, reason, source)) setOwnView(next);
    },
    [currentView, onViewChange, view],
  );

  /**
   * The cell holding the roving tab stop takes focus back after a key moved
   * it, and only then: a calendar that focused itself on every render would
   * steal the reader's place on the page.
   */
  useEffect(() => {
    const focusOptions = shouldRestoreFocus.current;
    if (focusOptions === null) return;
    const root = rootRef.current;
    const stop = root?.querySelector<HTMLElement>(
      '[data-part="cell"]:not([data-outside-month]) [data-part="day"][tabindex="0"], [data-part="period"][tabindex="0"]',
    );
    /* A key that crossed the month edge lands on the old page's trailing day
       first, and the page follows one render later. Focus waits for the page
       that holds the date, or the cell it took would be replaced under it —
       which a consumer owning `focusedDate` met as focus falling to the
       document. */
    if (stop === null || stop === undefined) {
      if (root?.querySelector('[data-part="day"][tabindex="0"]') == null) {
        shouldRestoreFocus.current = null;
      }
      return;
    }
    shouldRestoreFocus.current = null;
    stop.focus(focusOptions);
  });

  useImperativeHandle(
    ref,
    () => ({
      focus: (options?: FocusOptions) => {
        rootRef.current
          ?.querySelector<HTMLElement>(
            '[data-part="day"][tabindex="0"], [data-part="period"][tabindex="0"]',
          )
          ?.focus(options);
      },
      focusDate: (date: PlainDate, options?: FocusOptions) =>
        requestFocused(date, 'keyboard', undefined, options),
    }),
    [requestFocused],
  );

  const inert = useCallback((date: PlainDate) => isDateInert?.(date) === true, [isDateInert]);

  const unavailable = useCallback(
    (date: PlainDate) =>
      !inert(date) && (!isDateInRange(date, min, max) || isDateUnavailable?.(date) === true),
    [inert, isDateUnavailable, max, min],
  );

  const select = (date: PlainDate, reason: 'pointer' | 'keyboard', source: unknown) => {
    if (!editable || inert(date) || unavailable(date)) return;
    const next = nextValue(date, held, selectionMode);
    /* A day pressed in a week picker chooses the week it falls in. */
    requestValue(weekly ? snapToPeriods(next, 'week', weekRules) : next, reason, source);
    requestFocused(date, reason, source);
  };

  /** The run a press would make, drawn before it is made: whole weeks in a week picker. */
  function pendingRun() {
    if (selectionMode === 'range') {
      const run = previewRun(held, hovered ?? focused);

      return weekly && run !== null ? (snapToPeriods(run, 'week', weekRules) as DateRange) : run;
    }

    /* One week to choose: the row under the pointer is drawn by the stylesheet, so the chosen week keeps its band. */
    return null;
  }

  /** A press on a week number: the week whole, in a week picker or a range. */
  function pressWeek(week: CalendarWeek, event: MouseEvent) {
    /* The week's first day inside the month shown, so the page stays where it is. */
    const day = week.days.find((candidate) => !candidate.outsideMonth) ?? week.days[0]!;
    if (weekly) select(day.date, 'pointer', event);
    else selectWeek(week, event);
  }

  /** A press on a week number, which chooses the week whole, inside the bounds. */
  const selectWeek = (week: CalendarWeek, event: MouseEvent) => {
    const days = week.days.map((day) => day.date);
    const start = clampDate(days[0]!, min, max);
    const end = clampDate(days.at(-1)!, min, max);
    requestValue({ start, end }, 'pointer', event);
    requestFocused(start, 'pointer', event);
  };

  /**
   * A month the bounds leave no day of. The bounds are days, so a month is
   * refused only when it ends before `min` or starts after `max`; a month
   * `min` falls inside is still a month the reader may choose.
   */
  const monthUnavailable = (year: number, month: number) =>
    (min !== undefined && year * 12 + month < min.year * 12 + min.month) ||
    (max !== undefined && year * 12 + month > max.year * 12 + max.month);

  /**
   * A quarter or a year the bounds leave no day of. As with a month, a period
   * `min` or `max` falls inside is still one the reader may choose.
   */
  const periodUnavailable = (date: PlainDate) => {
    if (currentView === 'month' || currentView === 'day') {
      return monthUnavailable(date.year, date.month);
    }
    const end =
      currentView === 'quarter' ? quarterEnd(yearQuarterOf(date)) : plainDate(date.year, 12, 31);

    return (
      (min !== undefined && compareDate(end, min) < 0) ||
      (max !== undefined && compareDate(date, max) > 0)
    );
  };

  /**
   * A month, a quarter or a year cell chooses the period's first day, or, in
   * a range, one end of a run of whole periods.
   */
  const selectPeriod = (date: PlainDate, reason: 'pointer' | 'keyboard', source: unknown) => {
    if (!editable || periodUnavailable(date) || currentView === 'day') return;
    requestValue(
      snapToPeriods(nextValue(date, held, selectionMode), currentView, weekRules),
      reason,
      source,
    );
    requestFocused(date, reason, source);
  };

  /** One date held: the period it falls in is the one marked as chosen. */
  const heldDate = held === null || Array.isArray(held) || isRange(held) ? null : held;
  const heldRun =
    heldDate === null ? (isRange(held) ? held : null) : { start: heldDate, end: heldDate };
  /* A chosen week is drawn as the run of its days. */
  const drawnValue = weekly && heldDate !== null ? periodSpan(heldDate, 'week', weekRules) : held;

  /** Where the period a cell starts stands in the value. */
  function periodState(first: PlainDate): PeriodState {
    if (heldRun === null || currentView === 'day') return null;
    const span = periodSpan(first, currentView, weekRules);
    const within = (date: PlainDate | null) =>
      date !== null && compareDate(date, span.start) >= 0 && compareDate(date, span.end) <= 0;
    if (within(heldRun.start)) return 'start';
    if (within(heldRun.end)) return 'end';
    const { end, start } = heldRun;
    const inside =
      start !== null &&
      end !== null &&
      compareDate(span.start, start) > 0 &&
      compareDate(span.end, end) < 0;

    return inside ? 'inside' : null;
  }

  const onGridKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    /* The reader's own handler first, and it always runs. */
    onKeyDown?.(event as never);
    if (event.defaultPrevented) return;

    const rtl = rootRef.current !== null && getComputedStyle(rootRef.current).direction === 'rtl';
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const backward = rtl ? 'ArrowRight' : 'ArrowLeft';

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
      requestFocused(next, 'keyboard', event);
    };

    /**
     * The months of a year, as a grid of three columns: the arrows move one
     * month or one row, Home and End reach January and December, the page
     * keys move a year, and Enter or Space chooses. Escape is left alone, so
     * the surface above the calendar may close on it.
     */
    if (monthly && currentView === 'month') {
      const toMonth = (delta: number) => {
        const index = focused.year * 12 + (focused.month - 1) + delta;
        return plainDate(Math.floor(index / 12), (index % 12) + 1, 1);
      };
      const columns = VIEW_COLUMNS.month;
      switch (event.key) {
        case forward:
          return move(toMonth(1));
        case backward:
          return move(toMonth(-1));
        case 'ArrowUp':
          return move(toMonth(-columns));
        case 'ArrowDown':
          return move(toMonth(columns));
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
          selectPeriod(plainDate(focused.year, focused.month, 1), 'keyboard', event);
          return;
        default:
          break;
      }
    }

    /* The quarters, and the years where a year is the choice, keep the months' keyboard. */
    if (currentView === lowest && (currentView === 'quarter' || currentView === 'year')) {
      const answer = periodKey(currentView, {
        key: event.key,
        forward,
        backward,
        focused,
        page: yearPage(focused.year, YEAR_PAGE),
      });
      if (answer === null) return;
      if ('move' in answer) return move(answer.move);
      consume();
      selectPeriod(
        currentView === 'quarter'
          ? plainDate(focused.year, focused.month - ((focused.month - 1) % 3), 1)
          : plainDate(focused.year, 1, 1),
        'keyboard',
        event,
      );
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
        return move(startOfWeek(focused, format.firstDayOfWeek));
      case 'End':
        return move(endOfWeek(focused, format.firstDayOfWeek));
      case 'PageUp':
        return move(event.shiftKey ? stepYear(focused, -1).date : stepMonth(focused, -1).date);
      case 'PageDown':
        return move(event.shiftKey ? stepYear(focused, 1).date : stepMonth(focused, 1).date);
      case 'Enter':
      case ' ':
        consume();
        select(focused, 'keyboard', event);
        return;
      case 'Escape':
        /* The view closes before the surface does, which is the staging
           `dismissable-layer` asks a family to do: the key is simply not
           passed on, and no layer is asked to close. */
        /* In the day view the key is left alone, so a surface above the
           calendar may still close on it. */
        if (currentView === lowest) return;
        consume();
        requestView(currentView === 'year' ? viewWithin('month', lowest) : lowest, 'escape', event);
        return;
      default:
        return;
    }
  };

  const turnPage = (direction: 1 | -1) => (event: MouseEvent<HTMLButtonElement>) => {
    if (currentView === 'day') {
      /* The reader moves with the page rather than staying behind it, so the
         cell holding the tab stop is always one they can see. */
      requestFocused(stepMonth(focused, direction * resolvedMonths).date, 'pointer', event);
      return;
    }
    requestFocused(
      currentView === 'year'
        ? stepYear(focused, direction * YEAR_PAGE).date
        : stepYear(focused, direction).date,
      'pointer',
      event,
    );
  };

  /* Each paging button is named for the step it takes in the view showing. */
  const [previousName, nextName] =
    currentView === 'day'
      ? [t('previousMonth'), t('nextMonth')]
      : currentView === 'year'
        ? [t('previousYears'), t('nextYears')]
        : [t('previousYear'), t('nextYear')];

  const shown = visibleMonths(page, resolvedMonths);
  const years = yearPage(focused.year, YEAR_PAGE);
  const heading =
    currentView === 'year'
      ? `${String(years[0] ?? focused.year)} – ${String(years.at(-1) ?? focused.year)}`
      : String(focused.year);

  const headerOf = (heading: readonly MonthYearPart[], index: number, count: number) =>
    header ? (
      <CalendarHeader
        editable={editable}
        heading={heading}
        headingId={`${headingId}-${String(index)}`}
        nextName={index === count - 1 ? nextName : undefined}
        onTurn={turnPage}
        onWalkUp={(event) =>
          requestView(currentView === 'day' ? 'month' : 'year', 'pointer', event)
        }
        previousName={index === 0 ? previousName : undefined}
        view={currentView}
      />
    ) : null;

  const children: ReactNode =
    currentView === 'day' ? (
      <div data-part="grids" data-part-grids="">
        {shown.map((month, index) => (
          <CalendarMonthTable
            editable={editable}
            firstDayOfWeek={format.firstDayOfWeek}
            fixedWeeks={resolvedFixedWeeks}
            focused={focused}
            format={format}
            filled={layout === 'fill'}
            header={headerOf(
              format.monthYearParts(plainDate(month.year, month.month, 1)),
              index,
              shown.length,
            )}
            headingId={header ? `${headingId}-${String(index)}` : undefined}
            inert={inert}
            key={`${String(month.year)}-${String(month.month)}`}
            month={month}
            onHover={setHovered}
            onWeek={editable && (weekly || selectionMode === 'range') ? pressWeek : undefined}
            dayLabel={dayLabel}
            marks={marks}
            renderDay={renderDay}
            renderDayTooltip={renderDayTooltip}
            markName={(mark) =>
              mark.count === undefined ? t('marked') : t('markCount', { count: mark.count })
            }
            onSelect={select}
            outsideDays={resolvedOutsideDays}
            over={isDateOver}
            pending={pending}
            today={today}
            unavailable={unavailable}
            value={drawnValue}
            weekend={format.weekend}
            weekName={(week) =>
              weekly
                ? t('weekDescription', weekSpan(week.days[0]!.date, weekRules, resolvedLocale))
                : t('chooseWeek', { week: week.weekNumber })
            }
            weekRules={weekly ? weekRules : undefined}
            weekNumbers={resolvedWeekNumbers}
          />
        ))}
      </div>
    ) : (
      <>
        {headerOf([{ type: 'month', value: heading }], 0, 1)}
        <CalendarPeriods
          focused={focused}
          format={format}
          granularity={period}
          onChoose={(date, event) => selectPeriod(date, 'pointer', event)}
          onWalkDown={(date, next, event) => {
            requestFocused(date, 'pointer', event);
            requestView(next, 'pointer', event);
          }}
          refused={periodUnavailable}
          stateOf={periodState}
          t={t}
          view={currentView}
          years={years}
        />
      </>
    );

  const rootProps: CalendarRootProps = keyedProps({
    ...nativeProps,
    children,
    className,
    onKeyDown: onGridKeyDown,
    style,
    ...(disabled === true ? { 'data-disabled': '' } : {}),
    ...(invalid === true ? { 'data-invalid': '' } : {}),
    ...(readOnly === true ? { 'data-readonly': '' } : {}),
    ...(resolvedWeekNumbers ? { 'data-week-numbers': '' } : {}),
    ...(period === 'day' ? {} : { 'data-granularity': period }),
    ...(resolvedMonths > 1 ? { 'data-months': String(resolvedMonths) } : {}),
    ...(layout === 'fill' ? { 'data-layout': 'fill' } : {}),
    ...(lines ? { 'data-lines': '' } : {}),
    ...(dayAlign === 'start' ? { 'data-day-align': 'start' } : {}),
    ...(todayMark === 'disc' ? { 'data-today-mark': 'disc' } : {}),
    'data-calendar': resolvedCalendar,
    'data-columns': String(VIEW_COLUMNS[currentView]),
    'data-part': 'root',
    'data-ui': 'calendar',
    'data-view': currentView,
    ref: rootRef,
  }) as CalendarRootProps;

  return render === undefined ? (
    <div {...(rootProps as CalendarRootProps & { ref?: React.Ref<HTMLDivElement> })} />
  ) : (
    render(rootProps)
  );
}

/**
 * The view drawn for the one asked: never below the grid a choice is made in,
 * and the quarters only where a quarter is the choice.
 */
function viewWithin(asked: CalendarView, lowest: CalendarView): CalendarView {
  const rank: Record<CalendarView, number> = { day: 0, month: 1, quarter: 1, year: 2 };
  if (rank[asked] < rank[lowest]) return lowest;
  if (asked === 'quarter' && lowest !== 'quarter') return 'month';
  if (asked === 'month' && lowest === 'quarter') return 'quarter';

  return asked;
}
