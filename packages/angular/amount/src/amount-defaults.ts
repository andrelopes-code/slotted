import { inject, InjectionToken } from '@angular/core';

import { inheritDefaults } from '@slotted/core';
import type { CurrencyDisplay, CurrencyUnit } from '@slotted/core/currency';

export type AmountSize = 'inherit' | 'sm' | 'md' | 'lg' | 'xl';
export type AmountEmphasis = 'none' | 'integer';
export type AmountGoodWhen = 'none' | 'up' | 'down';
export type AmountSignDisplay = 'auto' | 'always' | 'exceptZero' | 'negative' | 'never';
export type AmountCurrencySign = 'standard' | 'accounting';
export type AmountNotation = 'standard' | 'compact';
export type AmountCompactDisplay = 'short' | 'long';

/** What an application decides once for every sum it draws. */
export interface AmountDefaults {
  /** An ISO 4217 code. A sum with no currency of its own and none here is an error. */
  currency: string | undefined;
  unit: CurrencyUnit;
  currencyDisplay: CurrencyDisplay;
  signDisplay: AmountSignDisplay;
  currencySign: AmountCurrencySign;
  notation: AmountNotation;
  compactDisplay: AmountCompactDisplay;
  goodWhen: AmountGoodWhen;
  emphasis: AmountEmphasis;
  size: AmountSize;
}

const FALLBACK: AmountDefaults = {
  currency: undefined,
  unit: 'major',
  currencyDisplay: 'symbol',
  signDisplay: 'auto',
  currencySign: 'standard',
  notation: 'standard',
  compactDisplay: 'short',
  goodWhen: 'none',
  emphasis: 'none',
  size: 'inherit',
};

/**
 * The injection token that holds the defaults of every amount; set them with
 * `provideAmountDefaults`.
 */
export const AMOUNT_DEFAULTS = new InjectionToken<AmountDefaults>('slotted amount defaults', {
  providedIn: 'root',
  factory: () => FALLBACK,
});

/**
 * An application states once the currency it keeps its books in, the unit its
 * ledger stores, and how its sums are drawn. A sum that states any of them
 * itself still wins, and a nested provider overrides only what it names.
 */
export function provideAmountDefaults(defaults: Partial<AmountDefaults>) {
  return {
    provide: AMOUNT_DEFAULTS,
    useFactory: (): AmountDefaults =>
      inheritDefaults(
        inject(AMOUNT_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/** What a sum draws here before it states anything of its own. */
export function injectAmountDefaults(): AmountDefaults {
  return inject(AMOUNT_DEFAULTS);
}
