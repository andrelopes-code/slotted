import type { FilterGroup } from '@slotted/core/filter';
import { useState } from 'react';

import type { FilterBarApply } from './filter-bar.types';

/**
 * The tree the sheet edits. Under `live` it is the bar's own; under `manual`
 * it is a draft taken from the bar's tree each time the sheet opens, which the
 * primary action applies and any other way of closing leaves behind.
 */
export function useSheetDraft(open: boolean, shown: FilterGroup | null, apply: FilterBarApply) {
  const [draft, setDraft] = useState(shown);
  const [wasOpen, setWasOpen] = useState(open);

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setDraft(shown);
  }

  return { set: setDraft, value: apply === 'manual' ? draft : shown };
}
