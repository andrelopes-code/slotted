import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { SlWrittenAttributes, injectWritten } from '@slotted/angular/host';

import { injectLocale } from '@slotted/angular/i18n';
import { amountTone, formatAmount } from '@slotted/core/currency';
import type { CurrencyDisplay, CurrencyUnit } from '@slotted/core/currency';

import { injectAmountDefaults } from './amount-defaults';
import type {
  AmountCompactDisplay,
  AmountCurrencySign,
  AmountEmphasis,
  AmountGoodWhen,
  AmountNotation,
  AmountSignDisplay,
  AmountSize,
} from './amount-defaults';

/**
 * A sum of money in one currency, as the locale in force writes it.
 *
 * Written on the consumer's own `<data>`, whose `value` attribute carries the
 * number: substituting the element is Angular's default, so this binding needs
 * no `render`. What it draws comes from `formatAmount` of
 * `@slotted/core/currency`, which the React binding calls too.
 *
 * Projected content is the placeholder drawn when `value` is `null`. Every
 * space in the template is load-bearing: a space between two parts would be a
 * space inside the sum.
 */
@Component({
  selector: 'data[slAmount]',
  standalone: true,
  exportAs: 'slAmount',
  hostDirectives: [SlWrittenAttributes],
  // prettier-ignore
  template: `@if (display(); as shown) {@for (part of shown.parts; track $index) {@if (part.type === 'literal') {{{ part.text }}} @else {<span [attr.data-part]="part.type" [attr.data-part-integer]="part.type === 'integer' ? '' : null" [attr.data-part-sign]="part.type === 'sign' ? '' : null" [attr.data-part-currency]="part.type === 'currency' ? '' : null" [attr.data-part-decimal]="part.type === 'decimal' ? '' : null" [attr.data-part-fraction]="part.type === 'fraction' ? '' : null" [attr.data-part-compact]="part.type === 'compact' ? '' : null" [attr.data-part-pad]="part.type === 'pad' ? '' : null" [attr.aria-hidden]="shown.full !== null || part.type === 'pad' ? true : null">{{ part.text }}</span>}}@if (shown.full !== null) {<span data-part="full" data-part-full="">{{ shown.full }}</span>}} @else {<ng-content></ng-content>}`,
  styleUrl: '../../../styles/src/amount/amount.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-ui': 'amount',
    'data-ui-amount': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.value]': 'display()?.value ?? null',
    '[attr.title]': 'title() ?? display()?.full ?? null',
    '[attr.data-size]': 'size() ?? defaults.size',
    '[attr.data-emphasis]': 'emphasis() ?? defaults.emphasis',
    '[attr.data-sign]': 'display()?.sign ?? null',
    '[attr.data-tone]': 'tone()',
    '[attr.data-compact]': 'display()?.full ? "" : null',
  },
})
export class SlAmount {
  /** The sum, in `unit`. `null` draws the projected placeholder. */
  readonly value = input.required<number | null>();
  /** An ISO 4217 code: `BRL`, `USD`, `JPY`. Defaults to the provider's. */
  readonly currency = input<string | undefined>(undefined);
  /** `minor` reads `value` as an integer of the currency's minor unit: `1234` is 12.34 BRL. */
  readonly unit = input<CurrencyUnit | undefined>(undefined);
  readonly currencyDisplay = input<CurrencyDisplay | undefined>(undefined);
  readonly signDisplay = input<AmountSignDisplay | undefined>(undefined);
  /** `accounting` writes a negative in parentheses where the locale does. */
  readonly currencySign = input<AmountCurrencySign | undefined>(undefined);
  readonly notation = input<AmountNotation | undefined>(undefined);
  readonly compactDisplay = input<AmountCompactDisplay | undefined>(undefined);
  /** Overrides the currency's minor units, for a unit price. */
  readonly fractionDigits = input<number | undefined>(undefined);
  /**
   * The fraction digits of the column this sum stands in. A sum with fewer
   * reserves the separator and zeros it lacks, invisibly, so the separators
   * of the column line up.
   */
  readonly alignFraction = input<number | undefined>(undefined);
  /** Which way is good news: a rise draws `success` under `up`. `none` draws no tone. */
  readonly goodWhen = input<AmountGoodWhen | undefined>(undefined);
  /** `integer` draws the currency, the separator and the cents a step down. */
  readonly emphasis = input<AmountEmphasis | undefined>(undefined);
  readonly size = input<AmountSize | undefined>(undefined);

  protected readonly defaults = injectAmountDefaults();
  /** A title the page wrote on the element wins over the whole value of a compact figure. */
  protected readonly title = injectWritten('title');
  private readonly locale = injectLocale();

  protected readonly display = computed(() => {
    const value = this.value();
    const currency = this.currency() ?? this.defaults.currency;

    if (currency === undefined)
      throw new Error('slAmount needs a currency, as an input or a default');

    if (value === null) return null;

    return formatAmount({
      value,
      currency,
      locale: this.locale(),
      unit: this.unit() ?? this.defaults.unit,
      currencyDisplay: this.currencyDisplay() ?? this.defaults.currencyDisplay,
      signDisplay: this.signDisplay() ?? this.defaults.signDisplay,
      currencySign: this.currencySign() ?? this.defaults.currencySign,
      notation: this.notation() ?? this.defaults.notation,
      compactDisplay: this.compactDisplay() ?? this.defaults.compactDisplay,
      fractionDigits: this.fractionDigits(),
      alignFraction: this.alignFraction(),
    });
  });

  protected readonly tone = computed(() => {
    const display = this.display();

    return display ? amountTone(display.sign, this.goodWhen() ?? this.defaults.goodWhen) : null;
  });
}
