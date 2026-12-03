import type { ReactNode, Ref } from 'react';

import { Button } from '../button';
import { SPINNER_RING } from '../button/spinner-ring';
import { Glyph, Icon } from '../icon';
import { useEntityPicker } from './entity-picker';
import { handleSheetKey } from './sheet-keys';

export interface EntityPickerSheetPanelProps {
  /** The label of the control, as a reader hears it. */
  readonly heading: string;
  /** The listbox, with the records, the offers and the status rows. */
  readonly list: ReactNode;
  readonly panelRef: Ref<HTMLDivElement>;
}

/**
 * The panel of an entity picker's bottom sheet: the grip, a header holding the
 * label and a search field bound to the control's query, the listbox, and,
 * for a multiple picker, a footer whose Done leaves the sheet with the choices
 * as they were made. The header sticks to the top of the screen over the list,
 * and the footer to its foot.
 */
export function EntityPickerSheetPanel({ heading, list, panelRef }: EntityPickerSheetPanelProps) {
  const picker = useEntityPicker();
  const headingId = `${picker.contentId}-heading`;

  return (
    <div
      aria-labelledby={headingId}
      aria-modal="true"
      data-part="content"
      data-part-content=""
      data-sheet-panel=""
      ref={panelRef}
      role="dialog"
    >
      <span aria-hidden="true" data-part="grip" data-part-grip="" />
      <div data-part="header" data-part-header="">
        <div data-part="title" data-part-title="" id={headingId}>
          {heading}
        </div>
        <div data-part="search" data-part-search="">
          <span aria-hidden="true" data-part="search-icon" data-part-search-icon="">
            {picker.search.indicator && picker.search.status === 'loading' ? (
              /* The answer to the query is travelling: the ring stands where the glass stood. A next
                 page is said by the row at the list's foot. */
              <span data-ui="spinner" data-ui-spinner="">
                {SPINNER_RING}
              </span>
            ) : (
              <Icon>
                <Glyph name="search" />
              </Icon>
            )}
          </span>
          <input
            aria-activedescendant={
              picker.highlighted === null ? undefined : picker.optionId(picker.highlighted)
            }
            aria-autocomplete="list"
            aria-controls={picker.contentId}
            aria-expanded="true"
            aria-label={picker.t('search')}
            autoComplete="off"
            data-part="search-input"
            data-part-search-input=""
            onChange={(event) => {
              picker.setTyped(event.currentTarget.value, event.nativeEvent);
            }}
            onKeyDown={(event) => handleSheetKey(picker, event)}
            placeholder={picker.t('searchPlaceholder')}
            role="combobox"
            spellCheck={false}
            type="text"
            value={picker.query}
          />
        </div>
      </div>

      {list}

      {picker.multiple && (
        <footer data-part="footer" data-part-footer="">
          <Button
            fullWidth
            onClick={(event) => {
              picker.setOpen(false, 'select', event.nativeEvent);
            }}
            tone="secondary"
            variant="outline"
          >
            {picker.t('done')}
          </Button>
        </footer>
      )}
    </div>
  );
}
