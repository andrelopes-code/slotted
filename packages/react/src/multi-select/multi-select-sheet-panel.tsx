import { withSelectorKey } from '@slotted/core/selector-key';
import type { HTMLAttributes, KeyboardEvent, ReactNode, Ref } from 'react';

import { Button } from '../button';
import { SPINNER_RING } from '../button/spinner-ring';
import { Glyph, Icon } from '../icon';
import { useMultiSelect } from './multi-select';
import { isCreateRow, moveHighlight } from './multi-select-collection';

export interface MultiSelectSheetPanelProps {
  /** The consumer's own attributes for the content part. */
  readonly attributes: HTMLAttributes<HTMLDivElement>;
  /** The label of the control, as a reader hears it. */
  readonly heading: string;
  /** The listbox, with the chosen band, the options and the status rows. */
  readonly list: ReactNode;
  /** The listbox element, which the field's arrows move the highlight in. */
  readonly listNode: HTMLElement | null;
  readonly panelRef: Ref<HTMLDivElement>;
}

/**
 * The panel of a multi-select's bottom sheet: the grip, a header holding the
 * label and a search field bound to the control's own text, the listbox, and a
 * footer whose Done leaves the sheet with the choices as they were made. The
 * header sticks to the top of the screen over the list, and the footer to its
 * foot.
 */
export function MultiSelectSheetPanel({
  attributes,
  heading,
  list,
  listNode,
  panelRef,
}: MultiSelectSheetPanelProps) {
  const multiSelect = useMultiSelect();

  /* The arrows move the highlight and Enter takes it, as in the control's field. */
  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const source = event.nativeEvent;
    const intents: Partial<Record<string, Parameters<typeof moveHighlight>[2]>> = {
      ArrowDown: 'next',
      ArrowUp: 'previous',
      PageDown: 'pageDown',
      PageUp: 'pageUp',
    };
    const intent = intents[event.key];

    if (intent !== undefined && listNode !== null) {
      event.preventDefault();
      const next = moveHighlight(listNode, multiSelect.highlighted, intent, multiSelect.loop);
      if (next !== null) multiSelect.setHighlighted(next, 'keyboard', source);
      return;
    }

    if (event.key !== 'Enter') return;

    const value = multiSelect.highlighted;
    const query = multiSelect.inputValue.trim();
    event.preventDefault();
    if (value !== null && !isCreateRow(listNode, value)) {
      multiSelect.toggle(value, 'select', source);
      multiSelect.setInputValue('', 'select', source);
      return;
    }

    if (!multiSelect.creatable || query === '') return;

    multiSelect.admit([query], 'submit', source);
    multiSelect.setInputValue('', 'submit', source);
  }

  return (
    <div
      {...attributes}
      {...withSelectorKey({}, 'part', 'content')}
      aria-labelledby={`${multiSelect.contentId}-heading`}
      aria-modal="true"
      data-loading={multiSelect.loading ? '' : undefined}
      data-search=""
      data-sheet-panel=""
      ref={panelRef}
      role="dialog"
    >
      <span aria-hidden="true" data-part="grip" data-part-grip="" />
      <div data-part="header" data-part-header="">
        <div data-part="title" data-part-title="" id={`${multiSelect.contentId}-heading`}>
          {heading}
        </div>
        <div data-part="search" data-part-search="">
          <span aria-hidden="true" data-part="search-icon" data-part-search-icon="">
            {multiSelect.loading ? (
              /* The answer to the query is travelling: the ring stands where the glass stood. */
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
              multiSelect.highlighted === null
                ? undefined
                : multiSelect.optionId(multiSelect.highlighted)
            }
            aria-autocomplete="list"
            aria-controls={multiSelect.contentId}
            aria-expanded="true"
            aria-label={multiSelect.t('search')}
            autoComplete="off"
            data-part="search-input"
            data-part-search-input=""
            onChange={(event) => {
              multiSelect.setInputValue(event.currentTarget.value, 'keyboard', event.nativeEvent);
            }}
            onKeyDown={handleSearchKeyDown}
            placeholder={multiSelect.t('searchPlaceholder')}
            role="combobox"
            spellCheck={false}
            type="text"
            value={multiSelect.inputValue}
          />
        </div>
      </div>

      {list}

      <footer data-part="footer" data-part-footer="">
        <Button
          fullWidth
          onClick={(event) => {
            multiSelect.setOpen(false, 'select', event.nativeEvent);
          }}
          tone="secondary"
          variant="outline"
        >
          {multiSelect.t('done')}
        </Button>
      </footer>
    </div>
  );
}
