import type { FilterSheetRow } from '@slotted/core/filter';

import { Glyph, Icon } from '../icon';
import type { FilterBarField } from './filter-bar.types';

export interface FilterBarSheetRowProps {
  row: FilterSheetRow<FilterBarField>;
  /** The words at the end of the row. */
  text: string;
  onOpen: (key: string) => void;
}

/**
 * One field of the sheet: its name, what it holds and the way in. A read-only
 * row reads its condition and opens nothing, and keeps the chevron's column
 * empty so its value ends where every other one does.
 */
export function FilterBarSheetRow({ onOpen, row, text }: FilterBarSheetRowProps) {
  const value = (
    <span data-part="sheet-value" data-part-sheet-value="" data-set={row.set ? '' : undefined}>
      {text}
    </span>
  );

  if (row.readOnly) {
    return (
      <div data-part="sheet-row" data-part-sheet-row="" data-readonly="">
        <span data-part="sheet-label" data-part-sheet-label="">
          {row.field.label}
        </span>{' '}
        {value}
        <span aria-hidden="true" data-part="sheet-mark" data-part-sheet-mark="" />
      </div>
    );
  }

  return (
    <button
      aria-haspopup="dialog"
      data-field={row.field.key}
      data-part="sheet-row"
      data-part-sheet-row=""
      onClick={() => onOpen(row.field.key)}
      type="button"
    >
      <span data-part="sheet-label" data-part-sheet-label="">
        {row.field.label}
      </span>
      {/* The space keeps the accessible name "label value" where the grid drops it from the layout. */}{' '}
      {value}
      <span data-part="sheet-mark" data-part-sheet-mark="">
        <Icon directional size="sm">
          <Glyph name="chevron-right" />
        </Icon>
      </span>
    </button>
  );
}
