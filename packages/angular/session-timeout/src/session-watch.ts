import {
  afterNextRender,
  computed,
  DestroyRef,
  Directive,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';

import { SlAlertDialog } from '@slotted/angular/dialog';
import type { DialogChangeRequest } from '@slotted/angular/dialog';
import { injectLocale, injectMessages } from '@slotted/angular/i18n';
import { durationLabel } from '@slotted/core/date';
import { sessionTimeoutMessages } from '@slotted/core/i18n';
import type { PartialMessages, SessionTimeoutMessages } from '@slotted/core/i18n';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import {
  createSessionWatch,
  SESSION_DANGER_AT,
  sessionWarnAt,
} from '@slotted/core/session-timeout';
import type {
  SessionEndReason,
  SessionSnapshot,
  SessionWatch,
} from '@slotted/core/session-timeout';
import type { TimerFormat } from '@slotted/core/timer';

/** An instant: a `Date`, milliseconds since the epoch, or an ISO 8601 text. */
export type SessionInstant = Date | number | string;

/** What renewing the session returns: the server's new end, or nothing when it keeps none. */
export type SessionExtendResult = SessionInstant | null | undefined | void;

/** How often the time left is said during the warning. */
const EVERY = 30_000;
const IDLE: SessionSnapshot = { phase: 'active', endsAt: 0, warnsAt: 0 };

/**
 * The session without a look: its phase, the time left and the two answers
 * to the warning, read through `#session="slSessionWatch"`. It says the time
 * left to assistive technology every 30 seconds of the warning. Written on a
 * `sl-alert-dialog`, it opens the dialog for the warning and answers its
 * close requests: Cancel renews the session, Action signs out.
 */
@Directive({
  selector: '[slSessionWatch]',
  standalone: true,
  exportAs: 'slSessionWatch',
})
export class SlSessionWatch {
  /** Milliseconds without activity before the warning. */
  readonly idleTimeout = input.required<number>();
  /** Milliseconds the warning lasts; never less than 20 seconds. Default one minute. */
  readonly warningDuration = input<number | undefined>(undefined);
  /** The server's own end of the session; the session never outlives it. */
  readonly expiresAt = input<SessionInstant | null | undefined>(undefined);
  /**
   * The channel the tabs of the application share the session on, named by the
   * application; `null` keeps the session to this tab.
   */
  readonly channel = input.required<string | null>();
  /** Renews the session on the server. A rejection keeps the warning and sets `failed`. */
  readonly extendSession = input<
    (() => Promise<SessionExtendResult> | SessionExtendResult) | undefined
  >(undefined);
  /** Milliseconds before the end at which the timer turns to the warning tone. Default 30% of the warning, at least 15 seconds. */
  readonly warnAt = input<number | undefined>(undefined);
  /** Milliseconds before the end at which the timer turns to the danger tone. Default 10 seconds. */
  readonly dangerAt = input<number>(SESSION_DANGER_AT);
  /** How the timer writes the time left. Default `digital`. */
  readonly format = input<TimerFormat | undefined>(undefined);
  /** Words laid over the catalog of the locale in force; named apart from the dialog's own `messages`. */
  readonly sessionMessages = input<PartialMessages<SessionTimeoutMessages> | undefined>(undefined);

  /** Once, when the session ends: `timeout`, `signOut` or `elsewhere`. */
  readonly expire = output<SessionEndReason>();

  /** The session's words, for markup of the application. */
  readonly t = injectMessages(sessionTimeoutMessages, this.sessionMessages);
  private readonly locale = injectLocale();
  private watch: SessionWatch | null = null;

  readonly snapshot = signal<SessionSnapshot>(IDLE);
  /** Whether a renewal is in progress. */
  readonly extending = signal(false);
  /** Whether the last renewal failed. */
  readonly failed = signal(false);
  readonly phase = computed(() => this.snapshot().phase);
  /** The warning tone's start, resolved. */
  readonly resolvedWarnAt = computed(() => {
    const { warnsAt, endsAt } = this.snapshot();

    return this.warnAt() ?? sessionWarnAt(warnsAt, endsAt);
  });

  private readonly settings = computed(() => ({
    idleTimeout: this.idleTimeout(),
    warningDuration: this.warningDuration(),
    expiresAt: toMillis(this.expiresAt()),
    channel: this.channel(),
  }));

  constructor() {
    afterNextRender(() => {
      this.watch = createSessionWatch(untracked(this.settings), {
        onChange: (snapshot) => this.snapshot.set(snapshot),
        onExpire: (reason) => this.expire.emit(reason),
      });
      this.snapshot.set(this.watch.snapshot());
    });

    effect(() => {
      const settings = this.settings();

      untracked(() => this.watch?.update(settings));
    });

    inject(DestroyRef).onDestroy(() => this.watch?.destroy());
    this.driveHostDialog();
    this.announceEveryHalfMinute();
  }

  /** Renews the session: the application's renewal, then the idle time starts again in every tab. */
  async extend() {
    if (this.extending()) return;

    this.extending.set(true);
    this.failed.set(false);

    try {
      const result = await this.extendSession()?.();

      this.watch?.extend(result === undefined ? undefined : (toMillis(result) ?? null));
    } catch {
      this.failed.set(true);
    } finally {
      this.extending.set(false);
    }
  }

  /** Ends the session now, in every tab. */
  signOut() {
    this.watch?.signOut();
  }

  /**
   * Answers a close request of the warning's alert dialog: refused, because
   * the phase decides; Action signs out and anything else renews.
   */
  answer(request: DialogChangeRequest) {
    if (request.value) return;

    request.cancel();

    if (request.result === 'confirm') this.signOut();
    else void this.extend();
  }

  /** On a `sl-alert-dialog`, the dialog is open exactly during the warning. */
  private driveHostDialog() {
    const dialog = inject(SlAlertDialog, { self: true, optional: true });

    if (dialog === null) return;

    effect(() => {
      const open = this.phase() === 'warning';

      untracked(() => dialog.open.set(open));
    });

    const subscription = dialog.openChangeRequest.subscribe((request) => this.answer(request));

    inject(DestroyRef).onDestroy(() => subscription.unsubscribe());
  }

  /** Says the time left every 30 seconds of the warning, on round values. */
  private announceEveryHalfMinute() {
    effect((onCleanup) => {
      const { phase, endsAt } = this.snapshot();

      if (phase !== 'warning') return;

      let timer: ReturnType<typeof setTimeout>;

      const next = () => {
        const left = endsAt - Date.now();
        const at = Math.floor((left - 1) / EVERY) * EVERY;

        if (at <= 0) return;

        timer = setTimeout(() => {
          const duration = durationLabel(at / 1000, untracked(this.locale), 'second');

          getLiveAnnouncer().announce(this.t('announcement', { duration }), {
            politeness: 'polite',
          });
          next();
        }, left - at);
      };

      next();
      onCleanup(() => clearTimeout(timer));
    });
  }
}

function toMillis(value: SessionExtendResult | null): number | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return Date.parse(value);

  return (value as Date).getTime();
}
