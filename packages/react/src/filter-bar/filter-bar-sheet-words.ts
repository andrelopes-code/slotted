import type { FilterSheetRow, FilterSheetWords } from '@slotted/core/filter';
import type { FamilyTranslator, FilterBarMessages } from '@slotted/core/i18n';

import { ruleWords } from './filter-bar-rules';
import type { FilterBarField } from './filter-bar.types';

/** The words a sheet row's value is written with, from the bar's messages. */
export function sheetWords(t: FamilyTranslator<FilterBarMessages>): FilterSheetWords {
  return {
    atLeast: (value) => t('sheetAtLeast', { value }),
    atMost: (value) => t('sheetAtMost', { value }),
    described: (row: FilterSheetRow) => {
      const words = ruleWords(t, row.field as FilterBarField, row.filter);

      return words.value === '' ? words.operator : `${words.operator} ${words.value}`;
    },
    empty: (row: FilterSheetRow) =>
      t('anyValue', { field: row.field.label, key: row.field.key, kind: row.field.kind }),
    mixed: t('sheetMixed'),
    more: (values, count) => t('moreValues', { count, values }),
    range: (from, to) => t('sheetRange', { from, to }),
  };
}

/**
 * A group's heading: its entry in `groupLabels`, or the key itself. The
 * translator writes a key it holds no message for as its own path, which is
 * how an entry that is not there is told apart.
 */
export function groupHeading(t: FamilyTranslator<FilterBarMessages>, group: string): string {
  const key = `groupLabels.${group}` as const;
  const text = t(key);

  return text === `filterBar.${key}` ? group : text;
}
