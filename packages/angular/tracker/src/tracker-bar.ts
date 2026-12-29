import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';

import { injectMessages } from '@slotted/angular/i18n';
import { injectWritten, SlWrittenAttributes } from '@slotted/angular/host';
import {
  SlTooltip,
  SlTooltipContent,
  SlTooltipLayer,
  SlTooltipTrigger,
} from '@slotted/angular/tooltip';
import { createRovingTabindex } from '@slotted/core/focus';
import { trackerMessages } from '@slotted/core/i18n';
import { groupTrackerItems, trackerCapacity, trackerName } from '@slotted/core/tracker';
import type { TrackerGroup, TrackerWords } from '@slotted/core/tracker';

import { SlTracker } from './tracker';

const CELL_SELECTOR = '[data-part="cell"]';
const ACTIVATE_KEYS = new Set(['Enter', ' ']);
/** The smallest block the stylesheet allows, when the theme states none. */
const FALLBACK_CELL = 4;

/**
 * The blocks, as a grid of one row: one tab stop, the arrows, Home and End
 * move along it. When the row is too narrow for one block per item, each
 * block stands for consecutive items and takes their worst status. Each
 * block is named by its tooltip, so a pointer and a screen reader meet the
 * same words.
 */
@Component({
  selector: 'div[slTrackerBar]',
  standalone: true,
  imports: [SlTooltip, SlTooltipContent, SlTooltipLayer, SlTooltipTrigger],
  template: `<div #row data-part="row" data-part-row="" role="row">
    @for (group of groups(); track group.key; let index = $index) {
      <ng-container slTooltip describes="label" [closeOnPress]="false">
        <div
          slTooltipTrigger
          data-part="cell"
          data-part-cell=""
          role="gridcell"
          [attr.data-status]="group.status"
          [attr.tabindex]="index === 0 ? 0 : -1"
          (click)="onActivate(group)"
          (keydown)="onKeyDown($event, group)"
        ></div>
        <ng-template slTooltipLayer>
          <div slTooltipContent>{{ name(group) }}</div>
        </ng-template>
      </ng-container>
    }
  </div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [SlWrittenAttributes],
  host: {
    'data-part': 'bar',
    'data-part-bar': '',
    role: 'grid',
    '[attr.aria-labelledby]':
      'writtenLabelledBy() ?? (tracker.hasLabel() ? tracker.labelId : null)',
    '[attr.aria-describedby]':
      'writtenDescribedBy() ?? (tracker.hasSummary() ? tracker.summaryId : null)',
    '[attr.data-activatable]': 'activatable() ? "" : null',
    '[attr.data-grouped]': 'groups().length < tracker.items().length ? "" : null',
  },
})
export class SlTrackerBar {
  protected readonly writtenDescribedBy = injectWritten('aria-describedby');
  protected readonly writtenLabelledBy = injectWritten('aria-labelledby');
  protected readonly tracker = inject(SlTracker);
  protected readonly t = injectMessages(trackerMessages, this.tracker.messages);

  private readonly row = viewChild.required<ElementRef<HTMLElement>>('row');
  /** How many blocks the row has room for; before the first measure, every item has a place. */
  private readonly capacity = signal(Number.POSITIVE_INFINITY);

  protected readonly activatable = this.tracker.activatable;
  protected readonly groups = computed(() => {
    const items = this.tracker.items();

    return groupTrackerItems(items, Math.min(this.capacity(), items.length) || items.length);
  });

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const element = this.row().nativeElement;
      const roving = createRovingTabindex(element, { itemSelector: CELL_SELECTOR, loop: false });
      const mutations = new MutationObserver(() => roving.refresh());
      const resize =
        typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => this.measure());

      mutations.observe(element, { childList: true, subtree: true });
      resize?.observe(element);
      this.measure();

      destroyRef.onDestroy(() => {
        resize?.disconnect();
        mutations.disconnect();
        roving.destroy();
      });
    });
  }

  protected name(group: TrackerGroup): string {
    return trackerName(group, this.t as TrackerWords);
  }

  protected onActivate(group: TrackerGroup) {
    if (this.activatable()) this.tracker.activate.emit(group.items);
  }

  protected onKeyDown(event: KeyboardEvent, group: TrackerGroup) {
    if (!this.activatable() || !ACTIVATE_KEYS.has(event.key)) return;

    event.preventDefault();
    this.tracker.activate.emit(group.items);
  }

  /** A row not laid out (hidden, detached) has no width to divide; it keeps the last count. */
  private measure() {
    const element = this.row().nativeElement;

    if (element.clientWidth === 0) return;

    const style = getComputedStyle(element);
    const cell = Number.parseFloat(style.getPropertyValue('--_cell-min')) || FALLBACK_CELL;
    const gap = Number.parseFloat(style.columnGap) || 0;

    this.capacity.set(trackerCapacity(element.clientWidth, cell, gap));
  }
}
