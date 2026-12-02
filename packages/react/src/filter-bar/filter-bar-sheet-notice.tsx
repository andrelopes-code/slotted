import type { FamilyTranslator, FilterBarMessages } from '@slotted/core/i18n';

import { Button } from '../button';
import { Skeleton, SkeletonRegion } from '../skeleton';
import type { FilterBarField, FilterBarFieldStatus, FilterBarSize } from './filter-bar.types';

export interface FilterBarSheetNoticeProps {
  field: FilterBarField;
  status: FilterBarFieldStatus;
  noMatch: boolean;
  query: string;
  onClearSearch: () => void;
  size: FilterBarSize;
  t: FamilyTranslator<FilterBarMessages>;
}

/** Seven option rows, as long as names run, while the options are on their way. */
const PLACEHOLDERS = ['60%', '40%', '60%', '40%', '60%', '40%', '60%'];

/**
 * What stands in place of the list: placeholder options while it loads, the
 * failure with Try again, or the search's miss with Clear search.
 */
export function FilterBarSheetNotice({
  field,
  noMatch,
  onClearSearch,
  query,
  size,
  status,
  t,
}: FilterBarSheetNoticeProps) {
  if (status === 'loading') {
    return (
      <SkeletonRegion aria-label={field.label}>
        {PLACEHOLDERS.map((inlineSize, index) => (
          <div data-part="sheet-placeholder" data-part-sheet-placeholder="" key={index}>
            <Skeleton inlineSize={inlineSize} shape="text" />
          </div>
        ))}
      </SkeletonRegion>
    );
  }

  if (status === 'error') {
    return (
      <div data-part="sheet-notice" data-part-sheet-notice="" role="alert">
        <span>{t('loadFailed', { field: field.label })}</span>
        <Button onClick={() => field.onRetry?.()} size={size} tone="secondary" variant="outline">
          {t('retry')}
        </Button>
      </div>
    );
  }

  if (!noMatch) return null;

  return (
    <div data-part="sheet-notice" data-part-sheet-notice="">
      <span>{t('noMatch', { field: field.label, query })}</span>
      <Button onClick={onClearSearch} size={size} tone="secondary" variant="outline">
        {t('clearSearch')}
      </Button>
    </div>
  );
}
