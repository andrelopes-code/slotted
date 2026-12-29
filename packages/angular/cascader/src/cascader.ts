import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  Directive,
  DestroyRef,
  effect,
  ElementRef,
  forwardRef,
  HostAttributeToken,
  inject,
  input,
  model,
  numberAttribute,
  output,
  signal,
  TemplateRef,
  untracked,
  viewChild,
  ViewContainerRef,
  ViewEncapsulation,
} from '@angular/core';
import type { EmbeddedViewRef } from '@angular/core';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';
import type { ControlValueAccessor, ValidationErrors, Validator } from '@angular/forms';
import { SlButton } from '@slotted/angular/button';
import { SlField } from '@slotted/angular/field';
import { injectLocale, injectMessages } from '@slotted/angular/i18n';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { cascaderBack, cascaderFit, cascaderMeasure, pathTo } from '@slotted/core/cascader';
import type { CascaderCheckedStrategy, CascaderLayoutAxis } from '@slotted/core/cascader';
import { revealWithin } from '@slotted/core/collection';
import type { TreeCollection } from '@slotted/core/collection';
import { cascaderMessages, type CascaderMessages, type PartialMessages } from '@slotted/core/i18n';
import { createDismissableLayer } from '@slotted/core/dismissable-layer';
import { attachContentSheet, SHEET_QUERY, watchMedia } from '@slotted/core/extent';
import type { Sheet } from '@slotted/core/extent';
import { createWidthGate } from '@slotted/core/measure';
import type { WidthGateHandle } from '@slotted/core/measure';
import { createCollapse, leadChipRoom } from '@slotted/core/overflow';
import type { CollapseHandle } from '@slotted/core/overflow';
import type { DismissableLayerHandle } from '@slotted/core/dismissable-layer';
import { createPortalRoot } from '@slotted/core/portal';
import type { PortalRootHandle } from '@slotted/core/portal';
import { createPositioner } from '@slotted/core/positioner';
import type { PositionerHandle } from '@slotted/core/positioner';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';
import { controlLabel } from '@slotted/core/text';
import { createTypeahead, isPrintable } from '@slotted/core/typeahead';
import type { TypeaheadHandle } from '@slotted/core/typeahead';

import { SlCascaderBody, SlCascaderNode } from './cascader-body';
import { injectCascaderDefaults } from './cascader-defaults';
import type {
  CascaderExpandOn,
  CascaderPresentation,
  CascaderSelectionMode,
  CascaderSize,
  CascaderValue,
  CascaderVariant,
} from './cascader-defaults';
import { CascaderEngine } from './cascader-engine';
import type { CascaderLoadRequest, CascaderRoom, CascaderSelectable } from './cascader-engine';

let instances = 0;

/** Under this width the frame draws the summary in place of tags, as the select's does. */
const NARROW_WIDTH = 120;

const directionOf = (node: Element | null): 'ltr' | 'rtl' =>
  node !== null && node.ownerDocument.defaultView?.getComputedStyle(node).direction === 'rtl'
    ? 'rtl'
    : 'ltr';

/**
 * The inputs both hosts read. A base class rather than a mixin: the two
 * components declare the same hierarchy, the same state and the same axes, and
 * Angular reads inherited signal inputs.
 */
@Directive()
abstract class CascaderBase<T> {
  readonly nodes = input<readonly T[]>([]);
  readonly getKey = input.required<(node: T) => string>();
  readonly getLabel = input.required<(node: T) => string>();
  readonly getChildren = input<((node: T) => readonly T[] | undefined) | undefined>(undefined);
  readonly getParent = input<((node: T) => string | null | undefined) | undefined>(undefined);
  readonly hasChildren = input<((node: T) => boolean) | undefined>(undefined);
  /** How many children a branch has, shown beside its name; `undefined` shows none. */
  readonly getChildrenCount = input<((node: T) => number | undefined) | undefined>(undefined);
  readonly isNodeDisabled = input<((node: T) => boolean) | undefined>(undefined);
  readonly isNodeLoading = input<((node: T) => boolean) | undefined>(undefined);
  readonly isNodeFailed = input<((node: T) => boolean) | undefined>(undefined);
  /** A second line under the name of a node. */
  readonly getDescription = input<((node: T) => string | undefined) | undefined>(undefined);
  /** Whether a node answers the query, in place of the text match of the language in force. */
  readonly filter = input<((node: T, query: string) => boolean) | undefined>(undefined);
  /** BCP 47, for the substring test and its marks. The language in force when absent. */
  readonly locale = input<string | undefined>(undefined);
  /** The roots are on their way: the first level waits as rows. */
  readonly loading = input(false, { transform: booleanAttribute });

  readonly selectionMode = input<CascaderSelectionMode | undefined>(undefined);
  readonly selectable = input<CascaderSelectable<T> | undefined>(undefined);
  readonly checkedStrategy = input<CascaderCheckedStrategy | undefined>(undefined);
  readonly layout = input<CascaderLayoutAxis | undefined>(undefined);
  readonly expandOn = input<CascaderExpandOn | undefined>(undefined);
  readonly search = input(undefined, {
    transform: (given: boolean | string | undefined) =>
      given === undefined ? undefined : booleanAttribute(given),
  });
  readonly size = input<CascaderSize | undefined>(undefined);
  readonly maxColumns = input<number | undefined, number | string | undefined>(undefined, {
    transform: (given) => (given === undefined ? undefined : numberAttribute(given)),
  });
  readonly maxCrumbs = input<number | undefined, number | string | undefined>(undefined, {
    transform: (given) => (given === undefined ? undefined : numberAttribute(given)),
  });
  readonly hoverDelay = input<number | undefined, number | string | undefined>(undefined, {
    transform: (given) => (given === undefined ? undefined : numberAttribute(given)),
  });
  readonly separator = input<string | undefined>(undefined);
  readonly readOnly = input(undefined, {
    transform: (given: boolean | string | undefined) =>
      given === undefined ? undefined : booleanAttribute(given),
  });
  /**
   * Words laid over the catalog of the language in force, key by key: the
   * placeholder, the buttons, the search field, the breadcrumb, and the
   * sentences a level and a search say.
   */
  readonly messages = input<PartialMessages<CascaderMessages> | undefined>(undefined);
  /** What a screen reader calls the control when no visible label names it. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** The id of the element that names the control. */
  readonly ariaLabelledBy = input<string | undefined>(undefined, { alias: 'aria-labelledby' });

  readonly value = model<CascaderValue>(null);
  readonly path = model<readonly string[]>([]);
  readonly activeKey = model<string | null>(null);
  readonly expandedKeys = model<readonly string[]>([]);
  readonly searchValue = model('');

  readonly valueChangeRequest = output<ChangeRequest<CascaderValue>>();
  readonly pathChangeRequest = output<ChangeRequest<readonly string[]>>();
  readonly activeKeyChangeRequest = output<ChangeRequest<string | null>>();
  readonly expandedKeysChangeRequest = output<ChangeRequest<readonly string[]>>();
  readonly searchValueChangeRequest = output<ChangeRequest<string>>();
  /** A level that has not arrived is on show; the signal aborts if the reader moves on. */
  readonly loadChildren = output<CascaderLoadRequest>();
  /** The reader pressed retry on a level that failed. */
  readonly retry = output<string>();

  protected readonly nodeTemplate = contentChild(SlCascaderNode);
  protected readonly defaults = injectCascaderDefaults();
  protected readonly identifier = `sl-cascader-${(instances += 1)}`;
  protected readonly treeId = `${this.identifier}-tree`;
  protected readonly room = signal<CascaderRoom>({
    available: undefined,
    columnMeasure: 192,
    inset: 2,
  });

  /** The family's words in the language in force, with this instance's `messages` laid over them. */
  readonly t = injectMessages(cascaderMessages, this.messages);
  private readonly inForceLocale = injectLocale();
  /** The locale the search compares and marks in: the `locale` input, or the language in force. */
  protected readonly resolvedLocale = computed(() => this.locale() ?? this.inForceLocale());
  protected readonly resolvedSize = computed(
    () => this.size() ?? this.fieldSize() ?? this.defaults.size,
  );
  protected readonly resolvedSeparator = computed(
    () => this.separator() ?? this.defaults.separator,
  );
  protected readonly resolvedExpandOn = computed(() => this.expandOn() ?? this.defaults.expandOn);
  protected readonly resolvedHoverDelay = computed(
    () => this.hoverDelay() ?? this.defaults.hoverDelay,
  );
  protected abstract readonly readOnlyState: () => boolean;

  readonly engine: CascaderEngine<T> = new CascaderEngine<T>({
    nodes: this.nodes,
    getKey: this.getKey,
    getLabel: this.getLabel,
    getChildren: this.getChildren,
    getParent: this.getParent,
    hasChildren: this.hasChildren,
    getChildrenCount: this.getChildrenCount,
    isNodeDisabled: this.isNodeDisabled,
    isNodeLoading: this.isNodeLoading,
    isNodeFailed: this.isNodeFailed,
    filter: this.filter,
    locale: this.resolvedLocale,
    loading: this.loading,
    multiple: computed(() => (this.selectionMode() ?? this.defaults.selectionMode) === 'multiple'),
    selectable: computed(() => this.selectable() ?? this.defaults.selectable),
    checkedStrategy: computed(() => this.checkedStrategy() ?? this.defaults.checkedStrategy),
    layout: computed(() => (this.drills() ? 'drill' : (this.layout() ?? this.defaults.layout))),
    search: computed(() => this.search() ?? this.defaults.search),
    maxColumns: computed(() => this.maxColumns() ?? this.defaults.maxColumns),
    maxCrumbs: computed(() => this.maxCrumbs() ?? this.defaults.maxCrumbs),
    readOnly: computed(() => this.readOnlyState()),
    t: this.t,
    room: this.room,
    value: this.value,
    path: this.path,
    activeKey: this.activeKey,
    expandedKeys: this.expandedKeys,
    searchValue: this.searchValue,
    valueChangeRequest: this.valueChangeRequest,
    pathChangeRequest: this.pathChangeRequest,
    activeKeyChangeRequest: this.activeKeyChangeRequest,
    expandedKeysChangeRequest: this.expandedKeysChangeRequest,
    searchValueChangeRequest: this.searchValueChangeRequest,
    loadChildren: this.loadChildren,
  });

  protected readonly nodeId = (key: string) => `${this.identifier}-node-${encodeURIComponent(key)}`;

  /** The size of the field around the control; the panel stands in no field. */
  protected fieldSize(): CascaderSize | undefined {
    return undefined;
  }

  /** Whether the tree is drawn one level at a time whatever the layout axis says: a sheet's. */
  protected drills(): boolean {
    return false;
  }

  private typeaheadHandle: TypeaheadHandle | null = createTypeahead({ timeout: 500 });

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.engine.destroy();
      this.typeaheadHandle?.destroy();
      this.typeaheadHandle = null;
    });
  }

  /** Typeahead in the level the reader is on, when no field holds the characters. */
  protected typeahead(key: string, source: Event): boolean {
    const handle = this.typeaheadHandle;
    if (handle === null || !isPrintable(key, handle.query.length > 0)) return false;
    const engine = this.engine;
    const collection = engine.collection() as TreeCollection<unknown>;
    const active = engine.activeKey;
    const node = active === null ? undefined : collection.nodeFor(active);
    const siblings =
      engine.layout() === 'tree'
        ? (engine.view().columns[0]?.nodes.map((entry) => entry.key) ?? [])
        : node === undefined
          ? collection.roots
          : collection.siblingsOf(node.key);
    const labels = siblings.map((sibling) => collection.nodeFor(sibling)?.label ?? '');
    const index = handle.match(key, labels, active === null ? -1 : siblings.indexOf(active));
    const target = siblings[index];
    if (target !== undefined) engine.setActive(target, 'keyboard', source);
    return true;
  }

  /**
   * Brings the active node into view inside its column, never the page:
   * `scrollIntoView` scrolled every ancestor, and on the first open it ran
   * before the surface was placed, so a cascader far down the page sent it
   * to its top.
   */
  protected scrollActive(container: HTMLElement | null) {
    const active = this.engine.activeKey;
    if (container === null || active === null) return;
    const node = container.ownerDocument.getElementById(this.nodeId(active));
    if (node !== null && container.contains(node)) revealWithin(node, container);
  }
}

/**
 * A control that picks one place in a hierarchy, or several.
 *
 * The control is `sl-select`'s control; the popup is an `ng-template` built
 * into the portal as it opens, as `sl-select` builds its own, and holds a tree
 * drawn as columns, one level at a time, or an indented list.
 */
@Component({
  selector: 'sl-cascader',
  standalone: true,
  exportAs: 'slCascader',
  imports: [NgTemplateOutlet, SlButton, SlCascaderBody, SlGlyph, SlIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: [
    '../../../styles/src/cascader/cascader.css',
    '../../../styles/src/sheet/sheet.css',
    '../../../styles/src/tag/tag.css',
    '../../../styles/src/skeleton/skeleton.css',
    '../../../styles/src/spinner/spinner.css',
  ],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SlCascader), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => SlCascader), multi: true },
  ],
  host: {
    'data-ui': 'cascader',
    'data-ui-cascader': '',
    'data-part': 'root',
    'data-part-root': '',
    /* The name a page writes on the element is forwarded to the trigger, and
       the root keeps none: ARIA 1.2 does not name a generic element. */
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
    '[attr.data-narrow]': "narrow() ? '' : null",
    '[attr.data-size]': 'resolvedSize()',
    '[attr.data-variant]': 'resolvedVariant()',
    '[attr.data-full-width]': "resolvedFullWidth() ? '' : null",
    '[attr.data-open]': "open() ? '' : null",
    '[attr.data-disabled]': "resolvedDisabled() ? '' : null",
    '[attr.data-readonly]': "readOnlyState() ? '' : null",
    '[attr.data-invalid]': "resolvedInvalid() ? '' : null",
    '[attr.data-required]': "resolvedRequired() ? '' : null",
    '[attr.data-loading]': "loading() ? '' : null",
  },
  template: `
    <button
      #trigger
      type="button"
      role="combobox"
      data-part="trigger"
      data-part-trigger=""
      [attr.aria-haspopup]="engineSearch() ? 'dialog' : 'tree'"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="open() ? (engineSearch() ? contentId : treeId) : null"
      [attr.aria-activedescendant]="triggerActiveDescendant()"
      [id]="field?.ids()?.control ?? null"
      [attr.aria-label]="ariaLabel() ?? null"
      [attr.aria-labelledby]="labelledBy()"
      [attr.aria-describedby]="field?.describedBy() ?? null"
      [attr.aria-readonly]="readOnlyState() ? true : null"
      [attr.aria-required]="resolvedRequired() ? true : null"
      [attr.aria-invalid]="resolvedInvalid() ? true : null"
      [disabled]="resolvedDisabled()"
      (click)="onTriggerClick($event)"
      (keydown)="onKey($event, false)"
      (blur)="onTouched()"
    >
      @if (engine.multiple) {
        <span data-part="value" data-part-value=""
          ><span data-part="summary" data-part-summary="">{{ summary() }}</span></span
        >
      } @else if (engine.emitted().length === 0) {
        <span data-part="placeholder" data-part-placeholder="">{{ t('placeholder') }}</span>
      } @else if (valueTemplate(); as template) {
        <span data-part="value" data-part-value="">
          <ng-container *ngTemplateOutlet="template; context: { $implicit: valuePath() }" />
        </span>
      } @else {
        <span data-part="value" data-part-value="">
          @for (segment of segments(); track segment.key) {
            @if (!$first) {
              <span data-part="value-separator" data-part-value-separator="" aria-hidden="true">{{
                resolvedSeparator()
              }}</span>
            }
            <span data-part="value-segment" data-part-value-segment="">{{ segment.label }}</span>
          }
        </span>
      }
    </button>

    @if (engine.multiple && engine.emitted().length > 0) {
      <span #tags data-part="tags" data-part-tags="">
        @for (key of engine.emitted(); track key) {
          <span
            data-ui="tag"
            data-ui-tag=""
            data-part="root"
            data-part-root=""
            data-size="sm"
            data-variant="soft"
          >
            <span data-part="body" data-part-body=""
              ><span data-part="label" data-part-label="">{{ engine.labelOf(key) }}</span></span
            >
            <button
              type="button"
              data-part="remove"
              data-part-remove=""
              [disabled]="resolvedDisabled() || readOnlyState()"
              [attr.aria-label]="removeLabel(key)"
              (click)="onRemove(key, $event)"
            >
              <span slIcon><svg slGlyph name="x"></svg></span>
            </button>
          </span>
        }
        <span
          #chipOverflow
          data-ui="tag"
          data-ui-tag=""
          data-part="root"
          data-part-root=""
          data-size="sm"
          data-variant="soft"
          data-overflow
          hidden
        >
          <span data-part="body" data-part-body=""
            ><span data-part="label" data-part-label="">+{{ collapsedCount() || 1 }}</span></span
          >
        </span>
      </span>
    }

    @if (showClear()) {
      <button
        type="button"
        data-part="clear"
        data-part-clear=""
        [attr.aria-label]="t('clear')"
        (click)="onClear($event)"
      >
        <span slIcon><svg slGlyph name="x"></svg></span>
      </button>
    }
    @if (loading()) {
      <span
        data-part="busy"
        data-part-busy=""
        data-ui="spinner"
        data-ui-spinner=""
        aria-hidden="true"
        ><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <circle cx="12" cy="12" r="8.875" />
          <circle cx="12" cy="12" r="8.875" pathLength="100" /></svg
      ></span>
    } @else {
      <span data-part="arrow" data-part-arrow="" aria-hidden="true"
        ><span slIcon><svg slGlyph name="chevron-down"></svg></span
      ></span>
    }
    @if (name(); as submission) {
      @for (key of engine.emitted(); track key) {
        <input type="hidden" [attr.name]="submission" [attr.form]="form() ?? null" [value]="key" />
      }
    }

    <!-- The search row: the anchored surface's first row, or the sheet's field under its title. -->
    <ng-template #searchRow>
      <div data-part="search" data-part-search="">
        <span slIcon><svg slGlyph name="search"></svg></span>
        <input
          data-part="search-input"
          data-part-search-input=""
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="true"
          [attr.aria-controls]="treeId"
          [attr.aria-label]="t('search')"
          [attr.aria-activedescendant]="
            engine.activeKey === null ? null : nodeId(engine.activeKey!)
          "
          [placeholder]="t('searchPlaceholder')"
          [value]="searchValue()"
          (input)="onSearchInput($event)"
          (keydown)="onKey($event, true)"
        />
      </div>
    </ng-template>

    <ng-template #body>
      <sl-cascader-body
        [engine]="engine"
        [nodeId]="nodeId"
        [treeId]="treeId"
        [focusable]="sheet()"
        [label]="ariaLabel()"
        [labelledBy]="labelledBy() ?? undefined"
        [separator]="resolvedSeparator()"
        [expandOn]="resolvedExpandOn()"
        [hoverDelay]="resolvedHoverDelay()"
        [nodeTemplate]="nodeTemplate()?.template"
        [getDescription]="getDescription()"
        [locale]="resolvedLocale()"
        (retry)="retry.emit($event)"
        (treeKeydown)="onKey($event, false)"
      />
    </ng-template>

    <ng-template #layer>
      <div
        data-ui="cascader"
        data-ui-cascader=""
        data-part="positioner"
        data-part-positioner=""
        [attr.data-layout]="engine.layout()"
        [attr.data-size]="resolvedSize()"
        [attr.data-selection]="engine.multiple ? 'multiple' : null"
        [attr.data-open]="open() && (positioned() || sheet()) ? '' : null"
        [attr.data-presentation]="sheet() ? 'sheet' : 'popover'"
        [attr.data-sheet]="sheet() ? 'panel' : null"
        [attr.inert]="open() ? null : ''"
      >
        @if (sheet()) {
          <div aria-hidden="true" data-part="backdrop" data-part-backdrop=""></div>
          <div
            data-part="content"
            data-part-content=""
            role="dialog"
            data-sheet-panel=""
            [id]="contentId"
            [attr.aria-labelledby]="contentId + '-heading'"
          >
            <span aria-hidden="true" data-part="grip" data-part-grip=""></span>
            <div data-part="header" data-part-header="">
              <div data-part="bar" data-part-bar="">
                @if (back(); as up) {
                  <button
                    type="button"
                    data-part="back"
                    data-part-back=""
                    [attr.aria-label]="up.label"
                    (click)="engine.goTo(up.key, 'pointer', $event)"
                  >
                    <span slIcon directional><svg slGlyph name="chevron-left"></svg></span>
                  </button>
                }
                <div data-part="title" data-part-title="" [id]="contentId + '-heading'">
                  {{ heading() }}
                </div>
              </div>
              @if (engineSearch()) {
                <ng-container [ngTemplateOutlet]="searchRow" />
              }
            </div>
            <ng-container [ngTemplateOutlet]="body" />
            @if (engine.multiple) {
              <footer data-part="footer" data-part-footer="">
                <button
                  slButton
                  type="button"
                  fullWidth
                  tone="secondary"
                  variant="outline"
                  (click)="setOpen(false, 'select', $event)"
                >
                  {{ t('done') }}
                </button>
              </footer>
            }
          </div>
        } @else {
          <div
            data-part="content"
            data-part-content=""
            [id]="contentId"
            [attr.role]="engineSearch() ? 'dialog' : null"
            [attr.aria-label]="engineSearch() ? (ariaLabel() ?? t('search')) : null"
          >
            @if (engineSearch()) {
              <ng-container [ngTemplateOutlet]="searchRow" />
            }
            <ng-container [ngTemplateOutlet]="body" />
          </div>
        }
      </div>
    </ng-template>
  `,
})
export class SlCascader<T = unknown>
  extends CascaderBase<T>
  implements ControlValueAccessor, Validator
{
  readonly open = model(false);
  readonly openChangeRequest = output<ChangeRequest<boolean>>();

  readonly closeOnSelect = input(undefined, {
    transform: (given: boolean | string | undefined) =>
      given === undefined ? undefined : booleanAttribute(given),
  });
  readonly clearable = input(undefined, {
    transform: (given: boolean | string | undefined) =>
      given === undefined ? undefined : booleanAttribute(given),
  });
  readonly variant = input<CascaderVariant | undefined>(undefined);
  readonly fullWidth = input(undefined, {
    transform: (given: boolean | string | undefined) =>
      given === undefined ? undefined : booleanAttribute(given),
  });
  readonly portal = input(undefined, {
    transform: (given: boolean | string | undefined) =>
      given === undefined ? undefined : booleanAttribute(given),
  });
  /** `auto` draws the tree in a bottom sheet on a phone (`CascaderPresentation`). Defaults to the provider, then `auto`. */
  readonly presentation = input<CascaderPresentation | undefined>(undefined);
  readonly disabled = input(undefined, {
    transform: (given: boolean | string | undefined) =>
      given === undefined ? undefined : booleanAttribute(given),
  });
  readonly required = input(undefined, {
    transform: (given: boolean | string | undefined) =>
      given === undefined ? undefined : booleanAttribute(given),
  });
  readonly invalid = input(undefined, {
    transform: (given: boolean | string | undefined) =>
      given === undefined ? undefined : booleanAttribute(given),
  });
  /** The id of the form the hidden inputs submit with, when the control stands outside it. */
  readonly form = input<string | undefined>(undefined);
  /** The name the hidden inputs carry; a static `name` attribute is read before it is written over. */
  readonly name = input<string | undefined>(
    inject(new HostAttributeToken('name'), { optional: true }) ?? undefined,
  );
  /** The value's path as the control prints it, replacing the segments. */
  readonly valueTemplate = input<TemplateRef<{ $implicit: readonly T[] }> | undefined>(undefined);

  protected readonly contentId = `${this.identifier}-content`;
  /** The field around the control: its label names the trigger, and its state is the default. */
  protected readonly field = inject(SlField, { optional: true });
  private readonly disabledByForm = signal(false);
  protected readonly resolvedDisabled = computed(
    () =>
      this.disabled() ??
      (this.disabledByForm() || (this.field?.disabled() ?? this.defaults.disabled)),
  );
  protected readonly readOnlyState = () =>
    this.readOnly() ?? this.field?.readOnly() ?? this.defaults.readOnly;
  protected readonly resolvedRequired = computed(
    () => this.required() ?? this.field?.required() ?? this.defaults.required,
  );
  protected readonly resolvedInvalid = computed(
    () => this.invalid() ?? this.field?.invalid() ?? this.defaults.invalid,
  );
  protected readonly labelledBy = computed(() =>
    this.ariaLabel() === undefined
      ? (this.ariaLabelledBy() ?? this.field?.ids().label ?? null)
      : null,
  );
  protected readonly resolvedVariant = computed(() => this.variant() ?? this.defaults.variant);
  protected readonly resolvedFullWidth = computed(
    () => this.fullWidth() ?? this.defaults.fullWidth,
  );
  protected readonly engineSearch = computed(() => this.search() ?? this.defaults.search);
  protected readonly positioned = signal(false);

  /** The screen is a phone's: `SHEET_QUERY`, read once the component is in a document. */
  private readonly phone = signal(false);
  /** The tree is a bottom sheet: `presentation="auto"`, on a phone. */
  readonly sheet = computed(
    () => (this.presentation() ?? this.defaults.presentation) === 'auto' && this.phone(),
  );
  /** The words that head the sheet: the label of the control, as a reader hears it. */
  protected readonly heading = signal('');
  /** One level up, named for a reader, while the sheet shows a level below the roots. */
  protected readonly back = computed(() => {
    if (!this.sheet()) return null;

    const view = this.engine.view();
    const up = view.searching ? null : cascaderBack(view.crumbs);
    if (up === null) return null;

    const label = up.key === undefined ? this.t('root') : this.engine.labelOf(up.key);

    return { key: up.key, label: this.t('back', { label }) };
  });

  protected readonly triggerActiveDescendant = computed(() =>
    this.open() && !this.engineSearch() && this.activeKey() !== null
      ? this.nodeId(this.activeKey() as string)
      : null,
  );

  protected readonly valuePath = computed(() => {
    const first = this.engine.emitted()[0];
    if (first === undefined || this.engine.multiple) return [];
    return pathTo(this.engine.collection() as TreeCollection<unknown>, first)
      .map((key) => this.engine.itemFor(key))
      .filter((item): item is T => item !== undefined);
  });

  protected readonly segments = computed(() => {
    const first = this.engine.emitted()[0];
    if (first === undefined) return [];
    const path = pathTo(this.engine.collection() as TreeCollection<unknown>, first);
    return path.length === 0
      ? [{ key: first, label: first }]
      : path.map((key) => ({ key, label: this.engine.labelOf(key) }));
  });

  protected readonly summary = computed(() => {
    const count = this.engine.emitted().length;
    return count === 0 ? '' : this.t('summary', { count });
  });

  protected readonly showClear = computed(
    () =>
      (this.clearable() ?? this.defaults.clearable) &&
      this.engine.emitted().length > 0 &&
      !this.resolvedDisabled() &&
      !this.readOnlyState(),
  );

  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly template = viewChild.required<TemplateRef<unknown>>('layer');
  private readonly triggerRef = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  /* The tag row, collapsed as the select's is: what overruns hides behind a measured +N,
     and under NARROW_WIDTH the frame has no room for a tag at all. */
  private readonly tags = viewChild<ElementRef<HTMLElement>>('tags');
  private readonly chipOverflow = viewChild<ElementRef<HTMLElement>>('chipOverflow');
  protected readonly collapsedCount = signal(0);
  protected readonly narrow = signal(false);
  private collapse: CollapseHandle | null = null;
  private widthGate: WidthGateHandle | null = null;

  private view: EmbeddedViewRef<unknown> | null = null;
  private portalRoot: PortalRootHandle | null = null;
  private positioner: PositionerHandle | null = null;
  private layer: DismissableLayerHandle | null = null;
  private layerNode: HTMLElement | null = null;
  /** The bottom sheet the layer is on a phone, which outlives the open state by its way out. */
  private sheetHandle: Sheet | null = null;
  private sheetPanel: HTMLElement | null = null;
  private onChange: (value: CascaderValue) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  constructor() {
    super();
    /* A sheet gives focus back once its layer is gone: focus on an `inert` trigger is refused. */
    this.engine.onCommitted = () => {
      this.setOpen(false, 'select');
      if (!this.sheet()) this.focus();
    };

    /* The forms API hears every value the family commits. */
    this.valueChangeRequest.subscribe((request) => {
      queueMicrotask(() => {
        if (!request.cancelled) this.onChange(request.value);
      });
    });

    effect(() => {
      this.engine.closeOnSelect = this.closeOnSelect() ?? this.defaults.closeOnSelect;
    });

    effect(() => {
      const row = this.tags()?.nativeElement ?? null;
      const trigger = this.chipOverflow()?.nativeElement ?? null;
      untracked(() => this.watchTags(row, trigger));
    });

    /* A value arriving or leaving changes what there is to fit. */
    effect(() => {
      this.engine.emitted();
      untracked(() => this.collapse?.refresh());
    });

    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => {
      this.collapse?.destroy();
      this.widthGate?.destroy();
    });

    afterNextRender(() => {
      destroyRef.onDestroy(watchMedia(SHEET_QUERY, (matches) => this.phone.set(matches)));
    });

    let wasOpen = false;
    effect(() => {
      const open = this.open() && !this.resolvedDisabled();
      untracked(() => {
        if (open && !wasOpen) this.show();
        if (!open && wasOpen) this.hide();
        wasOpen = open;
      });
    });

    effect(() => {
      const showing = this.open();
      this.engine.view();
      untracked(() => this.engine.syncLoads(showing));
    });

    /* The widest the window can reach, reserved on the layer, so a path that
       grows never pushes the layer back across the screen. */
    afterRenderEffect(() => {
      const layout = this.engine.layout();
      const room = this.room();
      const maxColumns = this.maxColumns() ?? this.defaults.maxColumns;
      const node = this.layerNode;
      if (node === null) return;
      if (layout !== 'columns') {
        node.style.removeProperty('inline-size');
        return;
      }
      const fit = cascaderFit({ ...room, maxColumns });
      node.style.inlineSize = `${fit * room.columnMeasure + room.inset}px`;
    });

    afterRenderEffect(() => {
      void this.activeKey();
      /* A sheet scrolls as one with its layer, which the sheet's own travel moves. */
      this.scrollActive(this.sheet() ? null : this.layerNode);
    });

    /* The layout is read from the room the first placement measures, so on
       the first open it changes after the positioner exists: a layout still
       matched to the trigger centered a 506px window on a 336px trigger, 85px
       to its start. The positioner follows the layout, as React's is rebuilt
       on it. */
    effect(() => {
      const matchWidth = this.engine.layout() !== 'columns';
      untracked(() => {
        if (this.positioner === null) return;
        this.positioner.setOptions({ matchWidth });
        void this.positioner.update();
      });
    });

    inject(DestroyRef).onDestroy(() => this.teardown());
  }

  focus() {
    this.triggerRef().nativeElement.focus({ preventScroll: true });
  }

  protected override fieldSize(): CascaderSize | undefined {
    return this.field?.size();
  }

  /* A sheet draws one level per screen, the drill layout, whatever the anchored layer takes. */
  protected override drills(): boolean {
    return this.sheet();
  }

  /** Shows the level that holds the value, as opening does. */
  revealValue() {
    this.engine.reveal();
  }

  protected setOpen(next: boolean, reason: ChangeReason, source?: unknown) {
    if (next === this.open()) return;
    let cancelled = false;
    this.openChangeRequest.emit({
      value: next,
      previous: this.open(),
      reason,
      source,
      get cancelled() {
        return cancelled;
      },
      cancel: () => {
        cancelled = true;
      },
    });
    if (!cancelled) this.open.set(next);
  }

  protected removeLabel(key: string) {
    return this.t('remove', { label: this.engine.labelOf(key) });
  }

  protected onTriggerClick(event: MouseEvent) {
    if (this.resolvedDisabled()) return;
    this.setOpen(!this.open(), event.detail === 0 ? 'keyboard' : 'pointer', event);
  }

  private watchTags(row: HTMLElement | null, trigger: HTMLElement | null) {
    this.collapse?.destroy();
    this.collapse = null;
    this.widthGate?.destroy();
    this.widthGate = null;
    this.narrow.set(false);
    if (row === null || trigger === null) {
      this.collapsedCount.set(0);
      return;
    }

    this.widthGate = createWidthGate(this.host, {
      at: NARROW_WIDTH,
      onChange: (narrow) => this.narrow.set(narrow),
    });
    this.collapse = createCollapse(row, {
      collapsible: () => true,
      fixedSize: leadChipRoom,
      onChange: (units) => this.collapsedCount.set(units.length),
      trigger: () => trigger,
      units: () => [...row.querySelectorAll<HTMLElement>(':scope > *:not([data-overflow])')],
    });
  }

  protected onRemove(key: string, event: MouseEvent) {
    this.engine.remove(key, event);
    this.focus();
  }

  protected onClear(event: MouseEvent) {
    this.engine.clear(event);
    this.focus();
  }

  protected onSearchInput(event: Event) {
    this.engine.setQuery((event.target as HTMLInputElement).value, 'keyboard', event);
  }

  protected onKey(event: KeyboardEvent, fromSearch: boolean) {
    if (this.resolvedDisabled()) return;
    if (event.key === 'Tab') {
      /* A sheet is modal: Tab goes on to its field, its way back and its Done. */
      if (this.open() && !this.sheet()) this.setOpen(false, 'blur', event);
      return;
    }
    if (!this.open()) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        this.setOpen(true, 'keyboard', event);
      }
      return;
    }
    if (event.key === 'Escape') return;
    /* In a sheet the tree holds focus, and a character goes on to the search field. */
    if (this.sheet() && !fromSearch && this.engineSearch() && isPrintable(event.key, false)) {
      this.layerNode
        ?.querySelector<HTMLInputElement>("[data-part='search-input']")
        ?.focus({ preventScroll: true });
      return;
    }
    if (!fromSearch && !this.engineSearch() && this.typeahead(event.key, event)) {
      event.preventDefault();
      return;
    }
    if (fromSearch && (event.key === 'Home' || event.key === 'End')) return;
    /* The field owns the characters, the space included. */
    if (fromSearch && (event.key === ' ' || isPrintable(event.key, false))) return;
    const action = this.engine.handleKey(
      event.key,
      event,
      directionOf(event.currentTarget as Element),
      true,
    );
    if (action.type !== 'none') event.preventDefault();
  }

  private show() {
    if (this.view === null) {
      this.portalRoot = createPortalRoot({
        origin: this.triggerRef().nativeElement,
        disabled: (this.portal() ?? this.defaults.portal) === false,
      });
      this.view = this.viewContainer.createEmbeddedView(this.template());
      this.view.detectChanges();
      this.layerNode =
        (this.view.rootNodes.find(
          (node: unknown): node is HTMLElement => node instanceof HTMLElement,
        ) as HTMLElement | undefined) ?? null;
      if (this.layerNode === null) return;
      this.portalRoot.container?.append(this.layerNode);
    }
    const node = this.layerNode;
    if (node === null) return;

    if (this.sheet()) this.showSheet(node);
    else this.showAnchored(node);
  }

  /** The tree as a bottom sheet over the page, modal, headed by the control's label. */
  private showSheet(node: HTMLElement) {
    this.engine.reveal();
    this.view?.detectChanges();
    this.heading.set(controlLabel(this.triggerRef().nativeElement));

    const panel = node.querySelector<HTMLElement>('[data-sheet-panel]');
    this.layer = createDismissableLayer(node, {
      back: true,
      branches: [this.host],
      ...(panel === null ? {} : { content: panel }),
      escape: true,
      focusOutside: false,
      modal: true,
      outsidePress: true,
      outsidePressEvent: 'click',
      scrollLock: true,
      onDismiss: (request) => {
        const source = request.source as Event | undefined;
        if (request.reason === 'escape' && this.engine.query !== '') {
          this.engine.setQuery('', 'clear', source);
          return;
        }
        this.setOpen(false, request.reason === 'escape' ? 'escape' : 'outsidePress', source);
      },
    });

    /* The panel moves as every sheet does, one scroll with its tree. */
    if (panel !== null) this.sheetLayer(node, panel).sync(true);

    /* The tree holds focus, so the keyboard stays down until a touch on the search field. */
    node.querySelector<HTMLElement>("[role='tree']")?.focus({ preventScroll: true });
  }

  private showAnchored(node: HTMLElement) {
    this.dropSheet();

    const surface = node.querySelector<HTMLElement>("[data-part='content']");
    if (surface !== null) {
      const measured = cascaderMeasure(surface);
      this.room.update((held) => ({ ...held, ...measured }));
    }

    this.engine.reveal();

    this.positioner = createPositioner(this.host, node, {
      align: 'start',
      side: 'bottom',
      sideOffset: 4,
      boundaryPadding: 8,
      matchWidth: this.engine.layout() !== 'columns',
      /* Anchored at the control's start, as the reserved width below assumes.
         A window slid along its side was as wide as the room its own position
         left: it grew, slid, and grew again, four widths in 50ms on a 412px
         screen, with a resize loop reported on every open. */
      shift: false,
      onPositioned: (position) => {
        if (this.room().available !== position.availableWidth) {
          this.room.update((held) => ({ ...held, available: position.availableWidth }));
        }
      },
    });
    /* `data-open` is written on the element in the task that opened the layer,
       with the position; the binding says it again on the next check. */
    void this.positioner.update().then(() => {
      if (this.open()) node.setAttribute('data-open', '');
      this.positioned.set(true);
    });

    this.layer = createDismissableLayer(node, {
      branches: [this.host],
      escape: true,
      focusOutside: false,
      modal: false,
      outsidePress: true,
      scrollLock: false,
      onDismiss: (request) => {
        const source = request.source as Event | undefined;
        if (request.reason === 'escape' && this.engine.query !== '') {
          this.engine.setQuery('', 'clear', source);
          return;
        }
        this.setOpen(false, request.reason === 'escape' ? 'escape' : 'outsidePress', source);
        if (request.reason === 'escape') this.focus();
      },
    });

    if (this.engineSearch()) {
      queueMicrotask(() =>
        node.querySelector<HTMLInputElement>("[data-part='search-input']")?.focus({
          preventScroll: true,
        }),
      );
    }
  }

  /** A sheet that travels down is taken down once it has gone; anything else goes at once. */
  private hide() {
    const sheet = this.sheetHandle !== null;
    this.positioned.set(false);
    /* The layer first: focus given back to an `inert` trigger is refused. */
    this.layer?.destroy();
    this.positioner?.destroy();
    this.layer = null;
    this.positioner = null;
    if (sheet) this.focus();
    this.engine.setQuery('', 'clear');
    this.sheetHandle?.sync(false);
    if (this.layerNode?.hasAttribute('data-sheet-moving') ?? false) return;

    this.teardown();
  }

  /** The layer is no sheet any longer, or is taken down. */
  private dropSheet() {
    this.sheetHandle?.destroy();
    this.sheetHandle = null;
    this.sheetPanel = null;
  }

  /** The sheet on this layer and panel, attached once. */
  private sheetLayer(layer: HTMLElement, panel: HTMLElement): Sheet {
    if (this.sheetHandle !== null && this.sheetPanel === panel) return this.sheetHandle;

    this.sheetHandle?.destroy();
    this.sheetPanel = panel;
    this.sheetHandle = attachContentSheet(layer, panel, {
      isOpen: () => untracked(this.open),
      onClose: () => this.setOpen(false, 'pointer'),
      onHidden: () => {
        if (!untracked(this.open)) this.teardown();
      },
    });

    return this.sheetHandle;
  }

  private teardown() {
    this.dropSheet();
    this.layer?.destroy();
    this.positioner?.destroy();
    this.portalRoot?.release();
    this.layerNode?.remove();
    this.view?.destroy();
    this.layer = null;
    this.positioner = null;
    this.portalRoot = null;
    this.layerNode = null;
    this.view = null;
  }

  writeValue(value: CascaderValue) {
    this.value.set(value ?? (this.engine.multiple ? [] : null));
  }

  registerOnChange(fn: (value: CascaderValue) => void) {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void) {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean) {
    this.disabledByForm.set(isDisabled);
  }

  /**
   * The validity the family owns: nothing chosen while required, and a key the
   * collection cannot resolve — a value that names a node no longer there.
   */
  validate(): ValidationErrors | null {
    const keys = this.engine.emitted();
    if (this.resolvedRequired() && keys.length === 0) return { required: true };
    const collection = this.engine.collection();
    const unresolved =
      this.nodes().length === 0 ? [] : keys.filter((key) => collection.nodeFor(key) === undefined);
    return unresolved.length > 0 ? { unresolved } : null;
  }
}

/**
 * The same tree on the page, without a control or a layer: a settings screen
 * or a sidebar. The tree takes focus and carries `aria-activedescendant`.
 */
@Component({
  selector: 'sl-cascader-panel',
  standalone: true,
  exportAs: 'slCascaderPanel',
  imports: [SlCascaderBody],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: [
    '../../../styles/src/cascader/cascader.css',
    '../../../styles/src/skeleton/skeleton.css',
    '../../../styles/src/spinner/spinner.css',
  ],
  host: {
    'data-ui': 'cascader',
    'data-ui-cascader': '',
    'data-part': 'content',
    'data-part-content': '',
    /* The name is the tree's; the panel's root keeps none. */
    '[attr.aria-label]': 'null',
    '[attr.data-layout]': 'engine.layout()',
    '[attr.data-size]': 'resolvedSize()',
    '[attr.data-selection]': "engine.multiple ? 'multiple' : null",
  },
  template: `
    <sl-cascader-body
      [engine]="engine"
      [nodeId]="nodeId"
      [treeId]="treeId"
      [focusable]="true"
      [label]="ariaLabel()"
      [labelledBy]="ariaLabelledBy()"
      [separator]="resolvedSeparator()"
      [expandOn]="resolvedExpandOn()"
      [hoverDelay]="resolvedHoverDelay()"
      [nodeTemplate]="nodeTemplate()?.template"
      [getDescription]="getDescription()"
      [locale]="resolvedLocale()"
      (retry)="retry.emit($event)"
      (treeKeydown)="onKey($event)"
    />
  `,
})
export class SlCascaderPanel<T = unknown> extends CascaderBase<T> {
  protected readonly readOnlyState = () => this.readOnly() ?? this.defaults.readOnly;
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;

  constructor() {
    super();
    effect(() => {
      this.engine.view();
      untracked(() => this.engine.syncLoads(true));
    });

    afterRenderEffect(() => {
      const measured = cascaderMeasure(this.host);
      const available = (this.host.parentElement ?? this.host).getBoundingClientRect().width;
      const held = this.room();
      if (
        held.available !== available ||
        held.columnMeasure !== measured.columnMeasure ||
        held.inset !== measured.inset
      ) {
        this.room.set({ available, ...measured });
      }
    });

    let revealed = false;
    afterRenderEffect(() => {
      if (revealed) return;
      revealed = true;
      if (untracked(() => this.activeKey()) === null) untracked(() => this.engine.reveal());
    });

    afterRenderEffect(() => {
      void this.activeKey();
      this.scrollActive(this.host);
    });

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => {
        const available = (this.host.parentElement ?? this.host).getBoundingClientRect().width;
        if (this.room().available !== available) {
          this.room.update((room) => ({ ...room, available }));
        }
      });
      queueMicrotask(() => observer.observe(this.host.parentElement ?? this.host));
      inject(DestroyRef).onDestroy(() => observer.disconnect());
    }
  }

  protected onKey(event: KeyboardEvent) {
    if (this.typeahead(event.key, event)) {
      event.preventDefault();
      return;
    }
    const action = this.engine.handleKey(
      event.key,
      event,
      directionOf(event.currentTarget as Element),
      true,
    );
    if (action.type !== 'none' && action.type !== 'close') event.preventDefault();
  }
}
