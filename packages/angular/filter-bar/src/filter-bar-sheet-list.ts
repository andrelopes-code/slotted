import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
  TemplateRef,
  ViewEncapsulation,
} from '@angular/core';
import { groupFilterSheetOptions } from '@slotted/core/filter';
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
import { injectLocale } from '@slotted/angular/i18n';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlSkeleton, SlSkeletonRegion } from '@slotted/angular/skeleton';
import { SlTextField, SlTextFieldInput, SlTextFieldStart } from '@slotted/angular/text-field';

import { groupHeading } from './filter-bar-sheet-words';
import type { FilterBarTranslator } from './filter-bar';
import type { FilterBarField, FilterBarSize } from './filter-bar.constants';

/** Seven option rows, as long as names run, while the options are on their way. */
const PLACEHOLDERS = ['60%', '40%', '60%', '40%', '60%', '40%', '60%'];

/**
 * The options of a set field in a drawer over the sheet: a way back, a search
 * that takes no focus on opening — the keyboard rises only when the reader
 * touches it — then "all" and the options under their headings. One touch
 * chooses a single value; a multi-value list toggles and stays. The twin of
 * `FilterBarSheetList` in `@slotted/react`.
 */
@Component({
  selector: 'sl-filter-bar-sheet-list',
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
    SlGlyph,
    SlIcon,
    SlSkeleton,
    SlSkeletonRegion,
    SlTextField,
    SlTextFieldInput,
    SlTextFieldStart,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
  template: `
    <ng-template
      #option
      let-label="label"
      let-context="context"
      let-chosen="chosen"
      let-value="value"
    >
      <button
        type="button"
        data-part="sheet-option"
        data-part-sheet-option=""
        [attr.role]="multiple() ? 'checkbox' : 'radio'"
        [attr.aria-checked]="chosen"
        (click)="choose(value)"
      >
        <span data-part="sheet-option-label" data-part-sheet-option-label="">{{ label }}</span>
        {{ ' ' }}
        <span data-part="sheet-option-context" data-part-sheet-option-context="">
          @if (isTemplate(context)) {
            <ng-container [ngTemplateOutlet]="context" />
          } @else {
            {{ context }}
          }
        </span>
        <span aria-hidden="true" data-part="sheet-option-check" data-part-sheet-option-check="">
          @if (chosen) {
            <span slIcon size="sm"><svg slGlyph name="check"></svg></span>
          }
        </span>
      </button>
    </ng-template>

    <sl-drawer
      side="bottom"
      size="full"
      initialFocus="container"
      [open]="true"
      (openChangeRequest)="$event.value ? null : closeRequest.emit()"
    >
      <div slDrawerResizer></div>
      <header slDrawerHeader>
        <button slDrawerBack [attr.aria-label]="t()('sheetBack')"></button>
        <h2 slDrawerTitle>{{ field().label }}</h2>
      </header>
      <div slDrawerBody inset="none">
        <div
          data-part="sheet-list"
          data-part-sheet-list=""
          data-ui="filter-bar"
          data-ui-filter-bar=""
          [attr.data-size]="size()"
        >
          <div data-part="sheet-search" data-part-sheet-search="">
            <div slTextField [size]="size()" [clearable]="true">
              <span slTextFieldStart
                ><span slIcon><svg slGlyph name="search"></svg></span
              ></span>
              <input
                slTextFieldInput
                type="search"
                [value]="query()"
                [attr.aria-label]="searchLabel()"
                [attr.placeholder]="searchLabel()"
                (valueChange)="query.set($event.value)"
              />
            </div>
          </div>

          @switch (status()) {
            @case ('loading') {
              <div slSkeletonRegion [attr.aria-label]="field().label">
                @for (inlineSize of placeholders; track $index) {
                  <div data-part="sheet-placeholder" data-part-sheet-placeholder="">
                    <span slSkeleton shape="text" [inlineSize]="inlineSize"></span>
                  </div>
                }
              </div>
            }
            @case ('error') {
              <div data-part="sheet-notice" data-part-sheet-notice="" role="alert">
                <span>{{ t()('loadFailed', { field: field().label }) }}</span>
                <button
                  slButton
                  type="button"
                  tone="secondary"
                  variant="outline"
                  [size]="size()"
                  (click)="field().onRetry?.()"
                >
                  {{ t()('retry') }}
                </button>
              </div>
            }
            @default {
              @if (searched() && groups().length === 0) {
                <div data-part="sheet-notice" data-part-sheet-notice="">
                  <span>{{ t()('noMatch', { field: field().label, query: query().trim() }) }}</span>
                  <button
                    slButton
                    type="button"
                    tone="secondary"
                    variant="outline"
                    [size]="size()"
                    (click)="query.set('')"
                  >
                    {{ t()('clearSearch') }}
                  </button>
                </div>
              } @else {
                <div
                  data-part="sheet-options"
                  data-part-sheet-options=""
                  [attr.role]="multiple() ? 'group' : 'radiogroup'"
                  [attr.aria-label]="field().label"
                >
                  @if (!searched()) {
                    <ng-container
                      [ngTemplateOutlet]="option"
                      [ngTemplateOutletContext]="{
                        label: t()('allOption', { field: field().label, key: field().key }),
                        chosen: values().length === 0,
                        value: null,
                      }"
                    />
                  }
                  @for (group of groups(); track group.group ?? '') {
                    <div role="presentation">
                      @if (group.group !== undefined) {
                        <div data-part="sheet-group" data-part-sheet-group="" role="presentation">
                          {{ heading(group.group) }}
                        </div>
                      }
                      @for (item of group.options; track item.value) {
                        <ng-container
                          [ngTemplateOutlet]="option"
                          [ngTemplateOutletContext]="{
                            label: item.label,
                            context: item.context,
                            chosen: values().includes(item.value),
                            value: item.value,
                          }"
                        />
                      }
                    </div>
                  }
                </div>
              }
            }
          }
        </div>
      </div>
      <footer slDrawerFooter>
        <button
          slButton
          type="button"
          tone="secondary"
          variant="outline"
          [fullWidth]="true"
          [size]="size()"
          (click)="closeRequest.emit()"
        >
          {{ t()('sheetBack') }}
        </button>
      </footer>
    </sl-drawer>
  `,
})
export class SlFilterBarSheetList {
  readonly field = input.required<FilterBarField>();
  readonly values = input.required<readonly string[]>();
  readonly size = input.required<FilterBarSize>();
  readonly t = input.required<FilterBarTranslator>();
  /** The chosen values; a single-value list is closed by its sheet once it has written. */
  readonly choiceChange = output<readonly string[]>();
  readonly closeRequest = output<void>();

  private readonly locale = injectLocale();

  protected readonly placeholders = PLACEHOLDERS;
  protected readonly query = signal('');
  protected readonly multiple = computed(() => this.field().multiple !== false);
  protected readonly status = computed(() => this.field().status ?? 'ready');
  protected readonly searched = computed(() => this.query().trim() !== '');
  protected readonly groups = computed(() =>
    groupFilterSheetOptions(this.field().options ?? [], this.query(), this.locale()),
  );
  protected readonly searchLabel = computed(() =>
    this.t()('sheetSearch', { field: this.field().label }),
  );

  protected heading(group: string) {
    return groupHeading(this.t(), group);
  }

  protected isTemplate(context: unknown): context is TemplateRef<unknown> {
    return context instanceof TemplateRef;
  }

  protected choose(value: string | null) {
    const values = this.values();

    if (value === null) this.choiceChange.emit([]);
    else if (!this.multiple()) this.choiceChange.emit([value]);
    else if (values.includes(value))
      this.choiceChange.emit(values.filter((each) => each !== value));
    else this.choiceChange.emit([...values, value]);
  }
}
