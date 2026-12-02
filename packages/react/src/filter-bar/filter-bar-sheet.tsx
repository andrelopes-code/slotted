import { withSelectorKey } from '@slotted/core/selector-key';
import {
  clearFilterSheet,
  filterSheetValueText,
  readFilterSheet,
  writeFilterSheet,
} from '@slotted/core/filter';
import type { FilterGroup, FilterSheetRow } from '@slotted/core/filter';
import type { FamilyTranslator, FilterBarMessages } from '@slotted/core/i18n';
import type { RefObject } from 'react';

import { Button } from '../button';
import {
  Drawer,
  DrawerActions,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerResizer,
  DrawerTitle,
} from '../drawer';
import { FilterBarSheetEditor } from './filter-bar-sheet-editor';
import { FilterBarSheetList } from './filter-bar-sheet-list';
import { FilterBarSheetRow } from './filter-bar-sheet-row';
import { sheetWords } from './filter-bar-sheet-words';
import { useSheetDraft } from './use-sheet-draft';
import type { RuleEnvironment } from './filter-bar-rules';
import type {
  FilterBarApply,
  FilterBarField,
  FilterBarOpenReason,
  FilterBarSize,
  FilterBarValueReason,
} from './filter-bar.types';

export interface FilterBarSheetProps {
  fields: readonly FilterBarField[];
  /** The tree the bar shows. */
  value: FilterGroup | null;
  onValueChange: (next: FilterGroup | null, reason: FilterBarValueReason) => void;
  open: boolean;
  onOpenChange: (open: boolean, reason: FilterBarOpenReason, source?: unknown) => void;
  /** The field whose screen is open over the sheet. */
  screen: string | null;
  onScreenChange: (key: string | null) => void;
  apply: FilterBarApply;
  /** The rows the filter kept, read by the primary action while the bar is not loading. */
  count: number | undefined;
  loading: boolean;
  readOnly: boolean;
  /** Opens the builder on the sheet's tree, from the footer, when the bar offers it. */
  onMore: ((tree: FilterGroup | null) => void) | undefined;
  container: Element | null | undefined;
  finalFocus: RefObject<HTMLElement | null>;
  renderOperand: RuleEnvironment['renderOperand'];
  size: FilterBarSize;
  t: FamilyTranslator<FilterBarMessages>;
}

/**
 * The bar's sheet: a bottom drawer at its content's height with one row per
 * field, Clear in its header while a field is on, and a full-width primary
 * action that closes it. Under `apply="manual"` every screen edits a draft
 * that the primary action applies; under `live` each screen writes the tree.
 */
export function FilterBarSheet({
  apply,
  container,
  count,
  fields,
  finalFocus,
  loading,
  onMore,
  onOpenChange,
  onScreenChange,
  onValueChange,
  open,
  readOnly,
  renderOperand,
  screen,
  size,
  t,
  value,
}: FilterBarSheetProps) {
  const draft = useSheetDraft(open, value, apply);

  const view = readFilterSheet(draft.value, fields);
  const words = sheetWords(t);
  const on = view.rows.filter((row) => row.set).length;
  const opened = view.rows.find((row) => row.field.key === screen && !row.readOnly);
  const show = count === undefined || loading ? t('sheetShow') : t('sheetShowCount', { count });

  function handleWrite(next: FilterGroup | null, reason: FilterBarValueReason) {
    if (apply === 'manual') draft.set(next);
    else onValueChange(next, reason);
  }

  function handleChoose(row: FilterSheetRow<FilterBarField>, values: readonly string[]) {
    handleWrite(writeFilterSheet(draft.value, row.field, { kind: 'values', values }), 'select');
    if (row.field.multiple === false) onScreenChange(null);
  }

  function handleShow(event: unknown) {
    if (apply === 'manual') onValueChange(draft.value, 'submit');
    onOpenChange(false, 'submit', event);
  }

  return (
    <Drawer
      container={container}
      finalFocus={finalFocus}
      onOpenChange={(next, request) =>
        onOpenChange(next, request.reason as FilterBarOpenReason, request.source)
      }
      open={open}
      side="bottom"
      size="content"
    >
      <DrawerPanel>
        <DrawerResizer />

        <DrawerHeader>
          <DrawerTitle>{t('sheetTitle')}</DrawerTitle>

          {on > 0 && !readOnly && (
            <DrawerActions>
              <Button
                render={(props) => <button {...withSelectorKey(props, 'part', 'sheet-clear')} />}
                onClick={() => handleWrite(clearFilterSheet(draft.value, fields), 'clear')}
                size={size}
                tone="secondary"
                variant="ghost"
              >
                {t('sheetClear')}
              </Button>
            </DrawerActions>
          )}
        </DrawerHeader>

        <DrawerBody inset="none">
          <div
            data-part="sheet"
            data-part-sheet=""
            data-size={size}
            data-ui="filter-bar"
            data-ui-filter-bar=""
          >
            {view.readOnly && (
              <p data-part="sheet-locked" data-part-sheet-locked="">
                {t('sheetLocked')}
              </p>
            )}

            {view.rows.map((row) => (
              <FilterBarSheetRow
                key={row.field.key}
                onOpen={onScreenChange}
                row={readOnly ? { ...row, readOnly: true } : row}
                text={filterSheetValueText(row, words)}
              />
            ))}
          </div>
        </DrawerBody>

        <DrawerFooter>
          <div
            data-part="sheet-actions"
            data-part-sheet-actions=""
            data-ui="filter-bar"
            data-ui-filter-bar=""
          >
            {onMore && (
              <Button
                render={(props) => <button {...withSelectorKey(props, 'part', 'sheet-more')} />}
                fullWidth
                onClick={() => onMore(draft.value)}
                size={size}
                tone="accent"
                variant="ghost"
              >
                {t('sheetMore')}
              </Button>
            )}

            <Button
              render={(props) => <button {...withSelectorKey(props, 'part', 'sheet-show')} />}
              fullWidth
              onClick={handleShow}
              size={size}
            >
              {show}
            </Button>
          </div>
        </DrawerFooter>

        {opened?.screen === 'list' && (
          <FilterBarSheetList
            field={opened.field}
            key={opened.field.key}
            onChoose={(values) => handleChoose(opened, values)}
            onClose={() => onScreenChange(null)}
            size={size}
            t={t}
            values={opened.operand.kind === 'values' ? opened.operand.values : []}
          />
        )}

        {opened && opened.screen !== 'list' && (
          <FilterBarSheetEditor
            key={opened.field.key}
            onClose={() => onScreenChange(null)}
            onWrite={handleWrite}
            renderOperand={renderOperand}
            row={opened}
            size={size}
            t={t}
            tree={draft.value}
          />
        )}
      </DrawerPanel>
    </Drawer>
  );
}
