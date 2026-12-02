import { groupFilterSheetOptions } from '@slotted/core/filter';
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
import { useLocale } from '../i18n';
import { Glyph, Icon } from '../icon';
import { TextField } from '../text-field';
import { FilterBarSheetNotice } from './filter-bar-sheet-notice';
import { FilterBarSheetOption } from './filter-bar-sheet-option';
import { groupHeading } from './filter-bar-sheet-words';
import type { FilterBarField, FilterBarSize } from './filter-bar.types';

export interface FilterBarSheetListProps {
  field: FilterBarField;
  values: readonly string[];
  /** Writes the chosen values; a single-value list closes once it has. */
  onChoose: (values: readonly string[]) => void;
  onClose: () => void;
  size: FilterBarSize;
  t: FamilyTranslator<FilterBarMessages>;
}

/**
 * The options of a set field in a drawer over the sheet: a way back, a search
 * that takes no focus on opening — the keyboard rises only when the reader
 * touches it — then "all" and the options under their headings. One touch
 * chooses a single value; a multi-value list toggles and stays.
 */
export function FilterBarSheetList({
  field,
  onChoose,
  onClose,
  size,
  t,
  values,
}: FilterBarSheetListProps) {
  const locale = useLocale();
  const [query, setQuery] = useState('');

  const multiple = field.multiple !== false;
  const status = field.status ?? 'ready';
  const groups = groupFilterSheetOptions(field.options ?? [], query, locale);
  const searched = query.trim() !== '';
  const listed = status === 'ready' && (!searched || groups.length > 0);

  function handleChoose(value: string | null) {
    if (value === null) onChoose([]);
    else if (!multiple) onChoose([value]);
    else if (values.includes(value)) onChoose(values.filter((each) => each !== value));
    else onChoose([...values, value]);
  }

  return (
    <Drawer
      initialFocus="container"
      onOpenChange={(open) => (open ? undefined : onClose())}
      open
      side="bottom"
      size="full"
    >
      <DrawerPanel>
        <DrawerResizer />

        <DrawerHeader>
          <DrawerBack aria-label={t('sheetBack')} />
          <DrawerTitle>{field.label}</DrawerTitle>
        </DrawerHeader>

        <DrawerBody inset="none">
          <div
            data-part="sheet-list"
            data-part-sheet-list=""
            data-size={size}
            data-ui="filter-bar"
            data-ui-filter-bar=""
          >
            <div data-part="sheet-search" data-part-sheet-search="">
              <TextField
                aria-label={t('sheetSearch', { field: field.label })}
                clearable
                onValueChange={setQuery}
                placeholder={t('sheetSearch', { field: field.label })}
                size={size}
                start={
                  <Icon>
                    <Glyph name="search" />
                  </Icon>
                }
                type="search"
                value={query}
              />
            </div>

            <FilterBarSheetNotice
              field={field}
              noMatch={searched && groups.length === 0}
              onClearSearch={() => setQuery('')}
              query={query.trim()}
              size={size}
              status={status}
              t={t}
            />

            {listed && (
              <div
                aria-label={field.label}
                data-part="sheet-options"
                data-part-sheet-options=""
                role={multiple ? 'group' : 'radiogroup'}
              >
                {!searched && (
                  <FilterBarSheetOption
                    chosen={values.length === 0}
                    label={t('allOption', { field: field.label, key: field.key })}
                    onPress={() => handleChoose(null)}
                    role={multiple ? 'checkbox' : 'radio'}
                  />
                )}

                {groups.map((group) => (
                  <div key={group.group ?? ''} role="presentation">
                    {group.group !== undefined && (
                      <div data-part="sheet-group" data-part-sheet-group="" role="presentation">
                        {groupHeading(t, group.group)}
                      </div>
                    )}

                    {group.options.map((option) => (
                      <FilterBarSheetOption
                        chosen={values.includes(option.value)}
                        context={option.context}
                        key={option.value}
                        label={option.label}
                        onPress={() => handleChoose(option.value)}
                        role={multiple ? 'checkbox' : 'radio'}
                      />
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        </DrawerBody>

        <DrawerFooter>
          <Button fullWidth onClick={onClose} size={size} tone="secondary" variant="outline">
            {t('sheetBack')}
          </Button>
        </DrawerFooter>
      </DrawerPanel>
    </Drawer>
  );
}
