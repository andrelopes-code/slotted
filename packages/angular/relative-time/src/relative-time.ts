import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { SlWrittenAttributes, injectWritten } from '@slotted/angular/host';

import { injectLocale } from '@slotted/angular/i18n';
import { formatRelativeTime } from '@slotted/core/date';
import type { RelativeTimeInput, RelativeTimeNumeric, RelativeTimeStyle } from '@slotted/core/date';
import { wakeAt } from '@slotted/core/ticker';

import { injectRelativeTimeDefaults } from './relative-time-defaults';

/**
 * An instant written relative to now, kept current, on the page's own `time`
 * element. Text, not a control: it announces nothing as it changes, because a
 * change of words every minute is noise to a screen reader.
 *
 * The first paint uses the clock the server stated through `now`, or none:
 * without one it is the date itself, which the server and the browser agree
 * on. Once rendered in the browser the component reads its own clock, then
 * wakes only at the instant the words change. Projected content is the
 * placeholder drawn when `value` names no instant.
 */
@Component({
  selector: 'time[slRelativeTime]',
  standalone: true,
  exportAs: 'slRelativeTime',
  hostDirectives: [SlWrittenAttributes],
  // prettier-ignore
  template: `@if (display(); as shown) {{{ shown.text }}<span data-part="full" data-part-full="">{{ ' ' + shown.full }}</span>} @else {<ng-content></ng-content>}`,
  styleUrl: '../../../styles/src/relative-time/relative-time.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-ui': 'relative-time',
    'data-ui-relative-time': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.datetime]': 'display()?.iso ?? null',
    '[attr.title]': 'title() ?? display()?.full ?? null',
    '[attr.data-format]': 'resolvedFormat()',
    '[attr.data-numeric]': 'resolvedNumeric()',
    '[attr.data-absolute]': 'display()?.absolute ? "" : null',
  },
})
export class SlRelativeTime {
  /** The instant: a `Date`, milliseconds since the epoch, or an ISO 8601 text. */
  readonly value = input.required<RelativeTimeInput>();
  /**
   * The clock of the first paint, in milliseconds since the epoch. A server
   * states it so the browser draws the same words.
   */
  readonly now = input<number | undefined>(undefined);
  /** How long the words are: "3 hours ago", "3 hr. ago", "3h ago". */
  readonly format = input<RelativeTimeStyle | undefined>(undefined);
  readonly numeric = input<RelativeTimeNumeric | undefined>(undefined);
  /** Days after which the date itself is written; `null` never writes it. */
  readonly absoluteAfter = input<number | null | undefined>(undefined);
  /** Keeps the words current. `false` draws them once. */
  readonly live = input<boolean | undefined>(undefined);
  readonly timeZone = input<string | undefined>(undefined);

  protected readonly defaults = injectRelativeTimeDefaults();
  /** A title the page wrote on the element wins over the full date. */
  protected readonly title = injectWritten('title');
  private readonly locale = injectLocale();
  /** The browser's clock, read once rendered and again at each change of words. */
  private readonly clock = signal<number | undefined>(undefined);

  protected readonly resolvedFormat = computed(() => this.format() ?? this.defaults.format);
  protected readonly resolvedNumeric = computed(() => this.numeric() ?? this.defaults.numeric);
  private readonly resolvedLive = computed(() => this.live() ?? this.defaults.live);

  protected readonly display = computed(() => {
    const after = this.absoluteAfter();

    return formatRelativeTime({
      value: this.value(),
      now: this.clock() ?? this.now(),
      locale: this.locale(),
      style: this.resolvedFormat(),
      numeric: this.resolvedNumeric(),
      absoluteAfter: after === undefined ? this.defaults.absoluteAfter : after,
      timeZone: this.timeZone() ?? this.defaults.timeZone,
    });
  });

  constructor() {
    afterNextRender(() => {
      if (this.resolvedLive() || this.now() === undefined) this.clock.set(Date.now());
    });

    effect((onCleanup) => {
      const next = this.display()?.nextChange ?? null;

      if (next === null || this.clock() === undefined || !this.resolvedLive()) return;

      onCleanup(wakeAt(next, () => this.clock.set(Date.now())));
    });
  }
}
