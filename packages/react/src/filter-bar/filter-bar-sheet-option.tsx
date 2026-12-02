import type { ReactNode } from 'react';

import { Glyph, Icon } from '../icon';

export interface FilterBarSheetOptionProps {
  label: string;
  context?: ReactNode;
  chosen: boolean;
  /** A radio of a single-value list, a checkbox of a multi-value one. */
  role: 'radio' | 'checkbox';
  onPress: () => void;
}

/** One value of a set field's list: its name, an optional context, and the check while chosen. */
export function FilterBarSheetOption({
  chosen,
  context,
  label,
  onPress,
  role,
}: FilterBarSheetOptionProps) {
  return (
    <button
      aria-checked={chosen}
      data-part="sheet-option"
      data-part-sheet-option=""
      onClick={onPress}
      role={role}
      type="button"
    >
      <span data-part="sheet-option-label" data-part-sheet-option-label="">
        {label}
      </span>
      {/* The space keeps the accessible name "label context" where the grid drops it from the layout. */}{' '}
      <span data-part="sheet-option-context" data-part-sheet-option-context="">
        {context}
      </span>
      <span aria-hidden="true" data-part="sheet-option-check" data-part-sheet-option-check="">
        {chosen ? (
          <Icon size="sm">
            <Glyph name="check" />
          </Icon>
        ) : null}
      </span>
    </button>
  );
}
