import type {
  FilterOperator,
  FilterSheetOperand,
  FilterSheetRangeProblem,
} from '@slotted/core/filter';
import type { FamilyTranslator, FilterBarMessages } from '@slotted/core/i18n';

import { Field, FieldError, FieldLabel } from '../field';
import { Operand } from './filter-bar-rules';
import type { RuleEnvironment } from './filter-bar-rules';
import type { FilterBarField, FilterBarSize } from './filter-bar.types';

export interface FilterBarSheetOperandsProps {
  field: FilterBarField;
  operator: FilterOperator;
  operand: FilterSheetOperand;
  onOperandChange: (operand: FilterSheetOperand) => void;
  problem: FilterSheetRangeProblem | null;
  renderOperand: RuleEnvironment['renderOperand'];
  size: FilterBarSize;
  t: FamilyTranslator<FilterBarMessages>;
}

/**
 * The kind's own controls, each with its label above: From and To at equal
 * width for a range, with the range's problem under To, or the one control
 * of any other operator. `renderOperand` replaces a control here as it does
 * in the builder.
 */
export function FilterBarSheetOperands({
  field,
  onOperandChange,
  operand,
  operator,
  problem,
  renderOperand,
  size,
  t,
}: FilterBarSheetOperandsProps) {
  const shared = { apply: () => undefined, field, operator, render: renderOperand, size };

  if (operand.kind !== 'range') {
    const value = operand.kind === 'value' ? operand.value : null;

    return (
      <Field necessity="none">
        <FieldLabel>{field.label}</FieldLabel>
        <Operand
          {...shared}
          index={0}
          label={field.label}
          onValueChange={(next) => onOperandChange({ kind: 'value', value: next })}
          value={value}
        />
      </Field>
    );
  }

  const from = t('from');
  const to = t('to');

  return (
    <div data-part="sheet-range" data-part-sheet-range="">
      <Field necessity="none">
        <FieldLabel>{from}</FieldLabel>
        <Operand
          {...shared}
          index={0}
          label={from}
          onValueChange={(next) => onOperandChange({ ...operand, from: next })}
          value={operand.from}
        />
      </Field>

      <Field invalid={problem === null ? undefined : true} necessity="none">
        <FieldLabel>{to}</FieldLabel>
        <Operand
          {...shared}
          index={1}
          label={to}
          onValueChange={(next) => onOperandChange({ ...operand, to: next })}
          value={operand.to}
        />
        {problem === 'reversed' && <FieldError>{t('sheetReversed', { from, to })}</FieldError>}
        {problem === 'incomplete' && <FieldError>{t('sheetIncomplete', { from, to })}</FieldError>}
      </Field>
    </div>
  );
}
