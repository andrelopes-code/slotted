import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  linkedSignal,
  output,
  ViewEncapsulation,
} from '@angular/core';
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
import { SlButton } from '@slotted/angular/button';
import {
  SlDrawer,
  SlDrawerBack,
  SlDrawerBody,
  SlDrawerFooter,
  SlDrawerHeader,
  SlDrawerResizer,
  SlDrawerTitle,
} from '@slotted/angular/drawer';
import { SlField, SlFieldError, SlFieldLabel } from '@slotted/angular/field';

import { SlFilterBarCondition, SlFilterBarPart } from './filter-bar';
import type {
  FilterBarSheetEditorContext,
  FilterBarTranslator,
  SlFilterBarOperand,
  SlFilterBarSheetEditor,
} from './filter-bar';
import type { FilterBarField, FilterBarSize, FilterBarValueReason } from './filter-bar.constants';

/** A field's screen writes the next tree, with the reason it was written for. */
export interface FilterBarSheetWrite {
  tree: FilterGroup | null;
  reason: FilterBarValueReason;
}

/**
 * A field's own screen over the sheet: From and To side by side for a range,
 * one control otherwise, or the field's `slFilterBarSheetEditor`; Remove and
 * Apply in its footer. Apply refuses a range whose To stands below its From.
 * The twin of `FilterBarSheetEditor` in `@slotted/react`.
 */
@Component({
  selector: 'sl-filter-bar-sheet-editor',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    SlButton,
    SlDrawer,
    SlDrawerBack,
    SlDrawerBody,
    SlDrawerFooter,
    SlDrawerHeader,
    SlDrawerResizer,
    SlDrawerTitle,
    SlField,
    SlFieldError,
    SlFieldLabel,
    /* The bar's file imports this one: its classes are read once both are evaluated. */
    forwardRef(() => SlFilterBarCondition),
    forwardRef(() => SlFilterBarPart),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { '[style.display]': '"contents"' },
  template: `
    <sl-drawer
      side="bottom"
      size="content"
      [open]="true"
      (openChangeRequest)="$event.value ? null : closeRequest.emit()"
    >
      <div slDrawerResizer></div>
      <header slDrawerHeader>
        <button slDrawerBack [attr.aria-label]="t()('sheetBack')"></button>
        <h2 slDrawerTitle>{{ row().field.label }}</h2>
      </header>
      <div slDrawerBody>
        <div
          data-part="sheet-editor"
          data-part-sheet-editor=""
          data-ui="filter-bar"
          data-ui-filter-bar=""
          [attr.data-kind]="row().field.kind"
          [attr.data-size]="size()"
        >
          @if (editor(); as own) {
            <ng-container [ngTemplateOutlet]="own.template" [ngTemplateOutletContext]="context()" />
          } @else if (operand().kind === 'range') {
            <div data-part="sheet-range" data-part-sheet-range="">
              <div slField necessity="none">
                <label slFieldLabel>{{ t()('from') }}</label>
                <div
                  slFilterBarCondition
                  [bare]="true"
                  [slot]="0"
                  [label]="t()('from')"
                  [withOperator]="false"
                  [field]="row().field"
                  [condition]="condition()"
                  [translator]="t()"
                  [size]="size()"
                  [operandTemplates]="operandTemplates()"
                  (conditionChange)="setEnd(0, $event)"
                ></div>
              </div>
              <div slField necessity="none" [invalid]="problem() === null ? undefined : true">
                <label slFieldLabel>{{ t()('to') }}</label>
                <div
                  slFilterBarCondition
                  [bare]="true"
                  [slot]="1"
                  [label]="t()('to')"
                  [withOperator]="false"
                  [field]="row().field"
                  [condition]="condition()"
                  [translator]="t()"
                  [size]="size()"
                  [operandTemplates]="operandTemplates()"
                  (conditionChange)="setEnd(1, $event)"
                ></div>
                @if (problem() === 'reversed') {
                  <p slFieldError>
                    {{ t()('sheetReversed', { from: t()('from'), to: t()('to') }) }}
                  </p>
                }
                @if (problem() === 'incomplete') {
                  <p slFieldError>
                    {{ t()('sheetIncomplete', { from: t()('from'), to: t()('to') }) }}
                  </p>
                }
              </div>
            </div>
          } @else {
            <div slField necessity="none">
              <label slFieldLabel>{{ row().field.label }}</label>
              <div
                slFilterBarCondition
                [bare]="true"
                [slot]="0"
                [label]="row().field.label"
                [withOperator]="false"
                [field]="row().field"
                [condition]="condition()"
                [translator]="t()"
                [size]="size()"
                [operandTemplates]="operandTemplates()"
                (conditionChange)="setEnd(0, $event)"
              ></div>
            </div>
          }
        </div>
      </div>
      <footer slDrawerFooter>
        @if (row().set) {
          <button
            slButton
            slFilterBarPart="sheet-remove"
            type="button"
            tone="secondary"
            variant="outline"
            [size]="size()"
            (click)="remove()"
          >
            {{ t()('sheetRemove') }}
          </button>
        }
        <button
          slButton
          slFilterBarPart="sheet-apply"
          type="button"
          [size]="size()"
          [disabled]="problem() !== null"
          (click)="applyScreen()"
        >
          {{ t()('apply') }}
        </button>
      </footer>
    </sl-drawer>
  `,
})
export class SlFilterBarSheetEditorScreen {
  readonly row = input.required<FilterSheetRow<FilterBarField>>();
  /** The tree the screen writes into. */
  readonly tree = input.required<FilterGroup | null>();
  readonly size = input.required<FilterBarSize>();
  readonly t = input.required<FilterBarTranslator>();
  readonly operandTemplates = input<readonly SlFilterBarOperand[]>([]);
  readonly editors = input<readonly SlFilterBarSheetEditor[]>([]);
  readonly write = output<FilterBarSheetWrite>();
  readonly closeRequest = output<void>();

  protected readonly operand = linkedSignal<FilterSheetOperand>(() => this.row().operand);
  protected readonly rule = linkedSignal<FilterDescriptor | null>(() => this.row().filter ?? null);
  protected readonly editor = computed(() =>
    this.editors().find((entry) => entry.field() === this.row().field.key),
  );
  protected readonly problem = computed(() =>
    this.editor() ? null : filterSheetRangeProblem(this.row().field, this.operand()),
  );
  /** The operands as the one condition the kind's controls edit. */
  protected readonly condition = computed(() => {
    const operand = this.operand();
    const operator = this.row().operator;

    if (operand.kind === 'range') return { end: operand.to, operator, value: operand.from };

    return { operator, value: operand.kind === 'value' ? operand.value : null };
  });
  protected readonly context = computed<FilterBarSheetEditorContext>(() => {
    const row = this.row();

    return {
      $implicit: row.field,
      field: row.field,
      operator: row.operator,
      set: (value) => this.rule.set(value),
      size: this.size(),
      value: this.rule(),
    };
  });

  protected setEnd(slot: 0 | 1, condition: { value?: unknown; end?: unknown }) {
    const operand = this.operand();
    const value = slot === 0 ? condition.value : condition.end;

    if (operand.kind !== 'range') this.operand.set({ kind: 'value', value });
    else if (slot === 0) this.operand.set({ ...operand, from: value });
    else this.operand.set({ ...operand, to: value });
  }

  protected applyScreen() {
    const row = this.row();
    const own = normalizeFilter(this.rule());
    const tree =
      this.editor() && own !== null
        ? withRuleFor(this.tree(), row.field.key, own)
        : writeFilterSheet(this.tree(), row.field, this.editor() ? null : this.operand());

    this.write.emit({ reason: 'submit', tree });
    this.closeRequest.emit();
  }

  protected remove() {
    this.write.emit({
      reason: 'remove',
      tree: writeFilterSheet(this.tree(), this.row().field, null),
    });
    this.closeRequest.emit();
  }
}
