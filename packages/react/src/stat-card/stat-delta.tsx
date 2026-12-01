import { statCardMessages } from '@slotted/core/i18n';
import { formatChange } from '@slotted/core/number';
import { keyedProps } from '@slotted/core/selector-key';
import '@slotted/styles/stat-card/stat-card.css';

import { useMemo } from 'react';

import { useLocale, useMessages } from '../i18n';
import { DeltaRun } from './delta-run';
import { toneOf, trendOf } from './stat-card-context';
import type { StatDeltaProps, StatDeltaRootProps } from './stat-card.types';

/**
 * The delta of a card where no card is: a row of a list, a table cell, a
 * figure the application draws. The same glyph, spoken direction, signed
 * change and tone as `StatCardDelta`, from props rather than from a card.
 */
export function StatDelta({
  children,
  format = 'percent',
  formatOptions,
  goodWhen = 'up',
  locale,
  messages,
  render,
  tone,
  value,
  ...nativeProps
}: StatDeltaProps) {
  const t = useMessages(statCardMessages, messages);
  const appLocale = useLocale();

  const trend = trendOf(value);
  const formatted = useMemo(
    () =>
      typeof value === 'number'
        ? formatChange(value, locale ?? appLocale, format === 'percent', formatOptions)
        : undefined,
    [appLocale, format, formatOptions, locale, value],
  );
  if (children === undefined && formatted === undefined) return null;

  /* The root holds the card's own delta part, so the card's rules paint it. */
  const props: StatDeltaRootProps = keyedProps({
    ...nativeProps,
    children: (
      <span
        {...keyedProps({
          'data-part': 'delta',
          'data-tone': tone ?? toneOf(trend, goodWhen),
          'data-trend': trend,
        })}
      >
        <DeltaRun trend={trend} word={t(trend)}>
          {children ?? formatted}
        </DeltaRun>
      </span>
    ),
    'data-part': 'root',
    'data-ui': 'stat-card',
    'data-variant': 'delta',
  });

  return render === undefined ? <span {...props} /> : render(props);
}
