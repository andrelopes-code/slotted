import { withSelectorKey } from '@slotted/core/selector-key';
import {
  filterSheetRangeProblem,
  normalizeFilter,
  withRuleFor,
  writeFilterSheet,
} from '@slotted/core/filter';
import type {
  FilterDescriptor,
  FilterGroup,
  FilterSheetOperand,
  FilterSheetRow,
} from '@slotted/core/filter';
import type { FamilyTranslator, FilterBarMessages } from '@slotted/core/i18n';
import { useState } from 'react';

import { Button } from '../button';
import {
  Drawer,
  DrawerBack,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerResizer,
  DrawerTitle,
} from '../drawer';
import { FilterBarSheetOperands } from './filter-bar-sheet-operands';
import type { RuleEnvironment } from './filter-bar-rules';
import type { FilterBarField, FilterBarSize, FilterBarValueReason } from './filter-bar.types';

export interface FilterBarSheetEditorProps {
  row: FilterSheetRow<FilterBarField>;
  /** The tree the screen writes into. */
  tree: FilterGroup | null;
  onWrite: (next: FilterGroup, reason: FilterBarValueReason) => void;
  onClose: () => void;
  renderOperand: RuleEnvironment['renderOperand'];
  size: FilterBarSize;
  t: FamilyTranslator<FilterBarMessages>;
}

/**
 * A field's own screen over the sheet: From and To side by side for a range,
 * one control otherwise, or the field's `sheet.editor`; Remove and Apply in
 * its footer. Apply refuses a range whose To stands below its From.
 */
export function FilterBarSheetEditor({
  onClose,
  onWrite,
  renderOperand,
  row,
  size,
  t,
  tree,
}: FilterBarSheetEditorProps) {
  const [operand, setOperand] = useState<FilterSheetOperand>(row.operand);
  const [rule, setRule] = useState<FilterDescriptor | null>(row.filter ?? null);

  const editor = row.field.sheet?.editor;
  const problem = editor ? null : filterSheetRangeProblem(row.field, operand);

  function handleApply() {
    const own = normalizeFilter(rule);
    const next =
      editor && own !== null
        ? withRuleFor(tree, row.field.key, own)
        : writeFilterSheet(tree, row.field, editor ? null : operand);

    onWrite(next, 'submit');
    onClose();
  }

  function handleRemove() {
    onWrite(writeFilterSheet(tree, row.field, null), 'remove');
    onClose();
  }

  return (
    <Drawer
      onOpenChange={(open) => (open ? undefined : onClose())}
      open
      side="bottom"
      size="content"
    >
      <DrawerPanel>
        <DrawerResizer />

        <DrawerHeader>
          <DrawerBack aria-label={t('sheetBack')} />
          <DrawerTitle>{row.field.label}</DrawerTitle>
        </DrawerHeader>

        <DrawerBody>
          <div
            data-kind={row.field.kind}
            data-part="sheet-editor"
            data-part-sheet-editor=""
            data-size={size}
            data-ui="filter-bar"
            data-ui-filter-bar=""
          >
            {editor ? (
              editor({
                field: row.field,
                onValueChange: setRule,
                operator: row.operator,
                size,
                value: rule,
              })
            ) : (
              <FilterBarSheetOperands
                field={row.field}
                onOperandChange={setOperand}
                operand={operand}
                operator={row.operator}
                problem={problem}
                renderOperand={renderOperand}
                size={size}
                t={t}
              />
            )}
          </div>
        </DrawerBody>

        <DrawerFooter>
          {row.set && (
            <Button
              render={(props) => <button {...withSelectorKey(props, 'part', 'sheet-remove')} />}
              onClick={handleRemove}
              size={size}
              tone="secondary"
              variant="outline"
            >
              {t('sheetRemove')}
            </Button>
          )}

          <Button
            render={(props) => <button {...withSelectorKey(props, 'part', 'sheet-apply')} />}
            disabled={problem !== null}
            onClick={handleApply}
            size={size}
          >
            {t('apply')}
          </Button>
        </DrawerFooter>
      </DrawerPanel>
    </Drawer>
  );
}
