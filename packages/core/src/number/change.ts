/**
 * A change as a delta writes it: its sign shown on every value but nought, so
 * `+12.4%` and `−2.1%` read as a change and `0%` as none. A fall takes the
 * minus sign (U+2212), as wide as the plus in tabular figures, where Intl
 * writes the narrower hyphen-minus. `percent` reads the value as a fraction,
 * at most one fraction digit; `options` override either.
 */
export function formatChange(
  value: number,
  locale: string | undefined,
  percent: boolean,
  options?: Intl.NumberFormatOptions,
): string {
  const format = new Intl.NumberFormat(locale, {
    signDisplay: 'exceptZero',
    ...(percent ? { style: 'percent', maximumFractionDigits: 1 } : {}),
    ...options,
  });

  return format
    .formatToParts(value)
    .map((part) => (part.type === 'minusSign' ? '−' : part.value))
    .join('');
}
