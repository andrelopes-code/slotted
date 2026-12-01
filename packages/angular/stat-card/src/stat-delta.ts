import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { injectLocale, injectMessages } from '@slotted/angular/i18n';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';
import { statCardMessages, type PartialMessages, type StatCardMessages } from '@slotted/core/i18n';
import { formatChange } from '@slotted/core/number';

import { optionalNumber } from './stat-card';
import {
  toneOf,
  trendOf,
  type StatCardDeltaFormat,
  type StatCardGoodWhen,
  type StatCardTone,
} from './stat-card.constants';

/**
 * The delta of a card where no card is: a row of a list, a table cell, a
 * figure the application draws. The same glyph, spoken direction, signed
 * change and tone as `slStatCardDelta`, from inputs rather than from a card.
 * The root holds the card's own delta part, so the card's rules paint it.
 */
@Component({
  selector: '[slStatDelta]',
  standalone: true,
  imports: [SlGlyph, SlIcon, SlVisuallyHidden],
  /* One glyph for a rise and a fall, turned over by the sheet for a fall. */
  template: `@if (shown()) {
    <span
      data-part="delta"
      data-part-delta=""
      [attr.data-trend]="trend()"
      [attr.data-tone]="resolvedTone()"
      ><span data-part="indicator" data-part-indicator="" aria-hidden="true"
        ><span slIcon [directional]="trend() !== 'flat'"
          ><svg slGlyph [name]="trend() === 'flat' ? 'minus' : 'trending-up'"></svg></span></span
      ><span slVisuallyHidden>{{ t(trend()) }} </span>{{ formatted() }}<ng-content
    /></span>
  }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  exportAs: 'slStatDelta',
  host: {
    'data-ui': 'stat-card',
    'data-ui-stat-card': '',
    'data-part': 'root',
    'data-part-root': '',
    'data-variant': 'delta',
    '[attr.hidden]': 'shown() ? null : ""',
  },
})
export class SlStatDelta {
  /** The change. Unset, nothing is drawn. */
  readonly value = input<number | undefined, unknown>(undefined, { transform: optionalNumber });
  /** `percent` reads the value as a fraction; `decimal` reads it as it is. */
  readonly format = input<StatCardDeltaFormat>('percent');
  readonly formatOptions = input<Intl.NumberFormatOptions | undefined>(undefined);
  /** Which way is good. */
  readonly goodWhen = input<StatCardGoodWhen>('up');
  /** An explicit tone, which wins over the one derived from `goodWhen`. */
  readonly tone = input<StatCardTone | undefined>(undefined);
  /** The locale the change is written in; the language in force when absent. */
  readonly locale = input<string | undefined>(undefined);
  /** Words laid over the catalog of the language in force: the direction words. */
  readonly messages = input<PartialMessages<StatCardMessages> | undefined>(undefined);

  protected readonly t = injectMessages(statCardMessages, this.messages);
  private readonly appLocale = injectLocale();

  readonly trend = computed(() => trendOf(this.value()));
  readonly resolvedTone = computed(() => this.tone() ?? toneOf(this.trend(), this.goodWhen()));
  readonly shown = computed(() => typeof this.value() === 'number');

  readonly formatted = computed(() => {
    const value = this.value();
    if (typeof value !== 'number') return '';

    return formatChange(
      value,
      this.locale() ?? this.appLocale(),
      this.format() === 'percent',
      this.formatOptions(),
    );
  });
}
