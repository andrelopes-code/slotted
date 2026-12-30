import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  forwardRef,
  inject,
  Injector,
  input,
  linkedSignal,
  output,
  viewChildren,
  ViewEncapsulation,
} from '@angular/core';
import {
  clearFilterSheet,
  filterSheetValueText,
  readFilterSheet,
  writeFilterSheet,
} from '@slotted/core/filter';
import type { FilterGroup, FilterSheetRow } from '@slotted/core/filter';
import { SlButton } from '@slotted/angular/button';
import {
  SlDrawer,
  SlDrawerActions,
  SlDrawerBody,
  SlDrawerFooter,
  SlDrawerHeader,
  SlDrawerResizer,
  SlDrawerTitle,
} from '@slotted/angular/drawer';
import type { DrawerChangeRequest } from '@slotted/angular/drawer';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

import { SlFilterBarPart } from './filter-bar';
import type { FilterBarTranslator, SlFilterBarOperand, SlFilterBarSheetEditor } from './filter-bar';
import { SlFilterBarSheetEditorScreen } from './filter-bar-sheet-editor';
import type { FilterBarSheetWrite } from './filter-bar-sheet-editor';
import { SlFilterBarSheetList } from './filter-bar-sheet-list';
import { sheetWords } from './filter-bar-sheet-words';
import type {
  FilterBarApply,
  FilterBarField,
  FilterBarOpenReason,
  FilterBarSize,
} from './filter-bar.constants';

/** The sheet asks to open or close, with the reason and the event behind it. */
export interface FilterBarSheetOpenRequest {
  open: boolean;
  reason: FilterBarOpenReason;
  source?: unknown;
}

/**
 * The bar's sheet: a bottom drawer at its content's height with one row per
 * field, Clear in its header while a field is on, and a full-width primary
 * action that closes it. Under `apply="manual"` every screen edits a draft
 * that the primary action applies; under `live` each screen writes the tree.
 * The twin of `FilterBarSheet` in `@slotted/react`.
 */
@Component({
  selector: 'sl-filter-bar-sheet',
  standalone: true,
  imports: [
    SlButton,
    SlDrawer,
    SlDrawerActions,
    SlDrawerBody,
    SlDrawerFooter,
    SlDrawerHeader,
    SlDrawerResizer,
    SlDrawerTitle,
    SlFilterBarSheetEditorScreen,
    SlFilterBarSheetList,
    SlGlyph,
    SlIcon,
    /* The bar's file imports this one: its class is read once both are evaluated. */
    forwardRef(() => SlFilterBarPart),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { '[style.display]': '"contents"' },
  template: `
    <sl-drawer
      side="bottom"
      size="content"
      [container]="container()"
      [finalFocus]="finalFocus() ?? undefined"
      [open]="open()"
      (openChangeRequest)="onDrawerRequest($event)"
    >
      <div slDrawerResizer></div>
      <header slDrawerHeader>
        <h2 slDrawerTitle>{{ t()('sheetTitle') }}</h2>
        @if (on() > 0 && !readOnly()) {
          <div slDrawerActions>
            <button
              slButton
              slFilterBarPart="sheet-clear"
              type="button"
              tone="secondary"
              variant="ghost"
              [size]="size()"
              (click)="clear()"
            >
              {{ t()('sheetClear') }}
            </button>
          </div>
        }
      </header>
      <div slDrawerBody inset="none">
        <div
          data-part="sheet"
          data-part-sheet=""
          data-ui="filter-bar"
          data-ui-filter-bar=""
          [attr.data-size]="size()"
        >
          @if (view().readOnly) {
            <p data-part="sheet-locked" data-part-sheet-locked="">{{ t()('sheetLocked') }}</p>
          }
          @for (row of view().rows; track row.field.key) {
            @if (row.readOnly || readOnly()) {
              <div data-part="sheet-row" data-part-sheet-row="" data-readonly="">
                <span data-part="sheet-label" data-part-sheet-label="">{{
                  row.field.label
                }}</span>{{ ' '
                }}<span
                  data-part="sheet-value"
                  data-part-sheet-value=""
                  [attr.data-set]="row.set ? '' : null"
                  >{{ text(row) }}</span
                >
                <span aria-hidden="true" data-part="sheet-mark" data-part-sheet-mark=""></span>
              </div>
            } @else {
              <button
                #rowButton
                type="button"
                aria-haspopup="dialog"
                data-part="sheet-row"
                data-part-sheet-row=""
                [attr.data-field]="row.field.key"
                (click)="screenChange.emit(row.field.key)"
              >
                <span data-part="sheet-label" data-part-sheet-label="">{{
                  row.field.label
                }}</span>{{ ' '
                }}<span
                  data-part="sheet-value"
                  data-part-sheet-value=""
                  [attr.data-set]="row.set ? '' : null"
                  >{{ text(row) }}</span
                >
                <span data-part="sheet-mark" data-part-sheet-mark="">
                  <span slIcon directional><svg slGlyph name="chevron-right"></svg></span>
                </span>
              </button>
            }
          }
        </div>
      </div>
      <footer slDrawerFooter>
        <div
          data-part="sheet-actions"
          data-part-sheet-actions=""
          data-ui="filter-bar"
          data-ui-filter-bar=""
        >
          @if (more()) {
            <button
              slButton
              slFilterBarPart="sheet-more"
              type="button"
              tone="accent"
              variant="ghost"
              [fullWidth]="true"
              [size]="size()"
              (click)="moreRequest.emit(draft())"
            >
              {{ t()('sheetMore') }}
            </button>
          }
          <button
            slButton
            slFilterBarPart="sheet-show"
            type="button"
            [fullWidth]="true"
            [size]="size()"
            (click)="show($event)"
          >
            {{ showLabel() }}
          </button>
        </div>
      </footer>

      @if (opened(); as row) {
        @if (row.screen === 'list') {
          <sl-filter-bar-sheet-list
            [field]="row.field"
            [values]="row.operand.kind === 'values' ? row.operand.values : []"
            [size]="size()"
            [t]="t()"
            (choiceChange)="choose(row, $event)"
            (closeRequest)="closeScreen(row.field.key)"
          />
        } @else {
          <sl-filter-bar-sheet-editor
            [row]="row"
            [tree]="draft()"
            [size]="size()"
            [t]="t()"
            [operandTemplates]="operandTemplates()"
            [editors]="editors()"
            (write)="write($event)"
            (closeRequest)="closeScreen(row.field.key)"
          />
        }
      }
    </sl-drawer>
  `,
})
export class SlFilterBarSheet {
  readonly fields = input.required<readonly FilterBarField[]>();
  /** The tree the bar shows. */
  readonly value = input.required<FilterGroup | null>();
  readonly open = input.required<boolean>();
  /** The field whose screen is open over the sheet. */
  readonly screen = input<string | null>(null);
  readonly apply = input.required<FilterBarApply>();
  /** The rows the filter kept, read by the primary action while the bar is not loading. */
  readonly count = input<number | undefined>(undefined);
  readonly loading = input(false);
  readonly readOnly = input(false);
  /** Whether the footer offers the builder. */
  readonly more = input(false);
  readonly container = input<Element | null | undefined>(undefined);
  readonly finalFocus = input<HTMLElement | null>(null);
  readonly operandTemplates = input<readonly SlFilterBarOperand[]>([]);
  readonly editors = input<readonly SlFilterBarSheetEditor[]>([]);
  readonly size = input.required<FilterBarSize>();
  readonly t = input.required<FilterBarTranslator>();

  readonly valueChange = output<FilterBarSheetWrite>();
  readonly openRequest = output<FilterBarSheetOpenRequest>();
  readonly screenChange = output<string | null>();
  /** Opens the builder on the sheet's tree. */
  readonly moreRequest = output<FilterGroup | null>();

  /**
   * The tree the sheet edits. Under `live` it is the bar's own; under
   * `manual` it is a draft taken from the bar's tree each time the sheet
   * opens, which the primary action applies and any other way of closing
   * leaves behind.
   */
  private readonly own = linkedSignal<
    { open: boolean; value: FilterGroup | null },
    FilterGroup | null
  >({
    source: () => ({ open: this.open(), value: this.value() }),
    computation: (source, previous) =>
      previous && previous.source.open === source.open ? previous.value : source.value,
  });
  protected readonly draft = computed(() =>
    this.apply() === 'manual' ? this.own() : this.value(),
  );
  protected readonly view = computed(() => readFilterSheet(this.draft(), this.fields()));
  protected readonly on = computed(() => this.view().rows.filter((row) => row.set).length);
  protected readonly opened = computed(() =>
    this.view().rows.find((row) => row.field.key === this.screen() && !row.readOnly),
  );
  protected readonly showLabel = computed(() => {
    const count = this.count();

    return count === undefined || this.loading()
      ? this.t()('sheetShow')
      : this.t()('sheetShowCount', { count });
  });
  private readonly words = computed(() => sheetWords(this.t()));
  private readonly rows = viewChildren<ElementRef<HTMLButtonElement>>('rowButton');
  private readonly injector = inject(Injector);

  protected text(row: FilterSheetRow) {
    return filterSheetValueText(row, this.words());
  }

  /**
   * Closes a screen and puts focus back on its row: the screen's drawer leaves
   * with the screen, and a drawer destroyed open hands focus back to nothing.
   */
  protected closeScreen(key: string) {
    this.screenChange.emit(null);
    afterNextRender(
      () =>
        this.rows()
          .find((row) => row.nativeElement.dataset['field'] === key)
          ?.nativeElement.focus(),
      { injector: this.injector },
    );
  }

  protected onDrawerRequest(request: DrawerChangeRequest) {
    this.openRequest.emit({
      open: request.value,
      reason: request.reason as FilterBarOpenReason,
      source: request.source,
    });
  }

  protected write(next: FilterBarSheetWrite) {
    if (this.apply() === 'manual') this.own.set(next.tree);
    else this.valueChange.emit(next);
  }

  protected clear() {
    this.write({ reason: 'clear', tree: clearFilterSheet(this.draft(), this.fields()) });
  }

  protected choose(row: FilterSheetRow<FilterBarField>, values: readonly string[]) {
    const tree = writeFilterSheet(this.draft(), row.field, { kind: 'values', values });

    this.write({ reason: 'select', tree });
    if (row.field.multiple === false) this.screenChange.emit(null);
  }

  protected show(event: Event) {
    if (this.apply() === 'manual') this.valueChange.emit({ reason: 'submit', tree: this.draft() });
    this.openRequest.emit({ open: false, reason: 'submit', source: event });
  }
}
