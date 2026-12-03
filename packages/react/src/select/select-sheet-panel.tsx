import { withSelectorKey } from '@slotted/core/selector-key';
import type { HTMLAttributes, ReactNode, Ref } from 'react';

import { Button } from '../button';
import { useSelect } from './select';

export interface SelectSheetPanelProps {
  /** The consumer's own attributes for the content part. */
  readonly attributes: HTMLAttributes<HTMLDivElement>;
  /** The label of the control, as a reader hears it. */
  readonly heading: string;
  /** The search field under the heading, or `null` without `search`. */
  readonly search: ReactNode;
  /** The options and groups, and the empty or loading row. */
  readonly rows: ReactNode;
  readonly listRef: Ref<HTMLDivElement>;
  readonly surfaceRef: Ref<HTMLDivElement>;
}

/**
 * The panel of a select's bottom sheet: the grip, a header holding the label
 * and the search field, the listbox, and for a multiple select a footer whose
 * Done leaves the sheet with the choices as they were made. The header sticks
 * to the top of the screen over the list, and the footer to its foot.
 */
export function SelectSheetPanel({
  attributes,
  heading,
  listRef,
  rows,
  search,
  surfaceRef,
}: SelectSheetPanelProps) {
  const select = useSelect();

  return (
    <div
      {...attributes}
      {...withSelectorKey({}, 'part', 'content')}
      aria-labelledby={`${select.contentId}-heading`}
      aria-modal="true"
      data-loading={select.loading ? '' : undefined}
      data-sheet-panel=""
      {...(search === null ? {} : { 'data-search': '' })}
      id={select.contentId}
      ref={surfaceRef}
      role="dialog"
    >
      <span aria-hidden="true" data-part="grip" data-part-grip="" />
      <div data-part="header" data-part-header="">
        <div data-part="title" data-part-title="" id={`${select.contentId}-heading`}>
          {heading}
        </div>
        {search}
      </div>

      <div
        aria-activedescendant={
          select.highlighted === null ? undefined : select.optionId(select.highlighted)
        }
        aria-busy={select.loading ? true : undefined}
        aria-labelledby={select.triggerId}
        aria-multiselectable={select.multiple ? true : undefined}
        data-part="list"
        data-part-list=""
        id={select.listId}
        onKeyDown={(event) => select.keys.current?.(event)}
        ref={listRef}
        role="listbox"
        tabIndex={-1}
      >
        {rows}
      </div>

      {select.multiple && (
        <footer data-part="footer" data-part-footer="">
          <Button
            fullWidth
            onClick={(event) => {
              select.setOpen(false, 'select', event.nativeEvent);
            }}
            tone="secondary"
            variant="outline"
          >
            {select.t('done')}
          </Button>
        </footer>
      )}
    </div>
  );
}
