import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  linkedSignal,
  output,
  signal,
  untracked,
  ViewEncapsulation,
} from '@angular/core';
import { injectWritten, SlWrittenAttributes } from '@slotted/angular/host';

import { injectLocale, injectMessages } from '@slotted/angular/i18n';
import { timerMessages } from '@slotted/core/i18n';
import type { PartialMessages, TimerMessages } from '@slotted/core/i18n';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';
import { wakeAt } from '@slotted/core/ticker';
import {
  pauseTimer,
  readTimer,
  resumeTimer,
  TIMER_STOPPED,
  timerAnnouncement,
  timerText,
} from '@slotted/core/timer';
import type { TimerFormat, TimerSpan } from '@slotted/core/timer';

import { injectTimerDefaults } from './timer-defaults';

/** An instant: a `Date`, milliseconds since the epoch, or an ISO 8601 text. */
export type TimerInstant = Date | number | string;

/**
 * A countdown to a deadline, a pausable countdown or a stopwatch. The time
 * is read from the clock, never added up from ticks, and the text changes on
 * the second it states, from one clock for the whole page. A deadline states
 * no time until the browser has read its own clock, so the server's guess is
 * never shown.
 */
@Component({
  selector: 'span[slTimer]',
  standalone: true,
  exportAs: 'slTimer',
  template: `<ng-content></ng-content
    ><span data-part="value" data-part-value="">{{ text() }}</span>`,
  styleUrl: '../../../styles/src/timer/timer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [SlWrittenAttributes],
  host: {
    'data-ui': 'timer',
    'data-ui-timer': '',
    'data-part': 'root',
    'data-part-root': '',
    role: 'timer',
    '[attr.aria-label]': 'writtenLabel() ?? label()',
    '[attr.data-format]': 'resolvedFormat()',
    '[attr.data-complete]': 'shown()?.complete ? "" : null',
    '[attr.data-overdue]': 'shown()?.overdue ? "" : null',
    '[attr.data-paused]': '!running() && !reading().complete ? "" : null',
    '[attr.data-tone]': 'tone()',
  },
})
export class SlTimer {
  protected readonly writtenLabel = injectWritten('aria-label');
  /** Counts down to this instant, then counts how late it is. */
  readonly deadline = input<TimerInstant | undefined>(undefined);
  /** Where a deadline countdown started, so a ring can draw the share left. */
  readonly from = input<TimerInstant | undefined>(undefined);
  /** Counts down this many milliseconds of run time. Without it or a deadline, counts up. */
  readonly duration = input<number | undefined>(undefined);
  /** Whether it runs. Binding it makes the state controlled. A deadline always runs. */
  readonly runningValue = input<boolean | undefined, unknown>(undefined, {
    alias: 'running',
    transform: (value: unknown) => (value === undefined ? undefined : booleanAttribute(value)),
  });
  readonly defaultRunning = input(true, { transform: booleanAttribute });
  /** Milliseconds left (counting down) or run (counting up) that turn it to the warning tone. */
  readonly warnAt = input<number | null | undefined>(undefined);
  /** The same for the danger tone. A deadline that passed is always in danger. */
  readonly dangerAt = input<number | null | undefined>(undefined);
  readonly format = input<TimerFormat | undefined>(undefined);
  /** What the timer measures, for its name and its announcements: "Reply due". */
  readonly label = input<string | undefined>(undefined);
  readonly messages = input<PartialMessages<TimerMessages> | undefined>(undefined);

  readonly runningChange = output<boolean>();
  /** Asked before it runs or stops: `timeout` when a countdown ends. */
  readonly runningChangeRequest = output<ChangeRequest<boolean>>();
  /** Once, when a countdown reaches zero while on screen. */
  readonly complete = output<void>();

  private readonly defaults = injectTimerDefaults();
  private readonly locale = injectLocale();
  private readonly t = injectMessages(timerMessages, this.messages);
  private readonly own = linkedSignal({
    source: this.runningValue,
    computation: (): boolean => true,
  });
  private readonly span = signal<TimerSpan>(TIMER_STOPPED);
  private readonly clock = signal<number | null>(null);

  private readonly deadlineMs = computed(() => toMillis(this.deadline()));
  readonly resolvedFormat = computed(() => this.format() ?? this.defaults.format);
  readonly running = computed(
    () => this.deadlineMs() !== undefined || (this.runningValue() ?? this.own()),
  );
  /** The reading at the last clock; the ring reads it too. */
  readonly reading = computed(() =>
    readTimer({
      deadline: this.deadlineMs(),
      from: toMillis(this.from()),
      duration: this.duration(),
      span: this.span(),
      now: this.clock() ?? this.deadlineMs() ?? 0,
      warnAt: this.warnAt(),
      dangerAt: this.dangerAt(),
      format: this.resolvedFormat(),
    }),
  );
  /** The reading, or `null` while a deadline has not been read against the browser's clock. */
  protected readonly shown = computed(() =>
    this.clock() === null && this.deadlineMs() !== undefined ? null : this.reading(),
  );
  protected readonly tone = computed(() => {
    const tone = this.shown()?.tone;

    return tone === undefined || tone === 'neutral' ? null : tone;
  });
  protected readonly text = computed(() => {
    const reading = this.shown();

    return reading === null ? '' : timerText(reading, this.resolvedFormat(), this.locale(), this.t);
  });

  constructor() {
    afterNextRender(() => this.clock.set(Date.now()));

    /* Runs once the clock is read, and again only when running changes. */
    let last: boolean | null = null;

    effect(() => {
      const running = this.running();

      if (this.clock() === null || running === last) return;

      last = running;

      untracked(() => {
        const now = Date.now();

        this.span.update((before) =>
          running ? resumeTimer(before, now) : pauseTimer(before, now),
        );
        this.clock.set(now);
      });
    });

    effect((onCleanup) => {
      const next = this.reading().nextChange;

      if (this.clock() === null || next === null) return;

      onCleanup(wakeAt(next, () => this.clock.set(Date.now())));
    });

    this.watchEnd();
    this.watchAnnouncements();
  }

  ngOnInit() {
    this.own.set(this.defaultRunning());
  }

  /** Starts the run time again from zero, keeping whether it runs. */
  reset() {
    const now = Date.now();

    this.span.set(this.running() ? resumeTimer(TIMER_STOPPED, now) : TIMER_STOPPED);
    this.clock.set(now);
  }

  /** The end is reported when it is seen to happen, not for a deadline already past on arrival. */
  private watchEnd() {
    let seen: boolean | null = null;

    effect(() => {
      const complete = this.reading().complete;

      if (this.clock() === null) return;

      const was = seen;

      seen = complete;

      if (was !== false || !complete) return;

      untracked(() => {
        this.complete.emit();

        if (this.deadlineMs() === undefined) this.request(false, 'timeout');
      });
    });
  }

  /** Says the state at a threshold and at the end, and at no other time. */
  private watchAnnouncements() {
    let before: string | null = null;

    effect(() => {
      const reading = this.reading();

      if (this.clock() === null) return;

      const moment = `${reading.tone}:${String(reading.complete)}`;
      const was = before;

      before = moment;

      if (was === null || was === moment) return;
      if (reading.tone === 'neutral' && !reading.complete) return;

      untracked(() =>
        getLiveAnnouncer().announce(
          timerAnnouncement(reading, this.label(), this.locale(), this.t),
          { politeness: 'polite' },
        ),
      );
    });
  }

  private request(next: boolean, reason: ChangeReason) {
    const state = createControllable<boolean>({
      controlled: this.runningValue(),
      initial: this.running(),
      onRequest: (change) => this.runningChangeRequest.emit(change),
      onChange: (value) => this.runningChange.emit(value),
    });

    if (state.request(next, reason)) this.own.set(next);
  }
}

function toMillis(value: TimerInstant | undefined): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return Date.parse(value);

  return value.getTime();
}
