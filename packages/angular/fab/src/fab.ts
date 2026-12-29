import {
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  model,
  numberAttribute,
  output,
  signal,
  untracked,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { injectMessages } from '@slotted/angular/i18n';
import {
  createFab,
  createFabMenu,
  createFabMove,
  MOST_ACTIONS,
  observeFabHover,
  tick,
} from '@slotted/core/fab';
import type { FabMenuEntry } from '@slotted/core/fab';
import { fabMessages } from '@slotted/core/i18n';
import type { FabMessages, PartialMessages } from '@slotted/core/i18n';
import { createControllable } from '@slotted/core/state';

import type { SlFabActions } from './fab-actions';
import { reportFab } from './fab-checks';
import { injectFabDefaults } from './fab-defaults';
import type {
  FabExtended,
  FabOpenReason,
  FabOpenRequest,
  FabPlacement,
  FabPlacementReason,
  FabPlacementRequest,
  FabPosition,
  FabShape,
  FabSize,
  FabTone,
} from './fab-defaults';

/**
 * The screen's main action, floating in a corner over the content. It holds
 * one `slFabButton`, with `slFabActions` when the action has kinds, an
 * `slFabGroup` of a few, or an `slFabBackToTop`. It takes no room in the page:
 * what scrolls under it reads `--slotted-fab-clearance` for the room it needs
 * at its end.
 */
@Component({
  selector: 'div[slFab]',
  standalone: true,
  exportAs: 'slFab',
  template: `
    @if (actions()?.scrim()) {
      <div data-part="scrim" data-part-scrim=""></div>
    }
    <div #stack data-part="stack" data-part-stack=""><ng-content /></div>
  `,
  styleUrl: '../../../styles/src/fab/fab.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-ui': 'fab',
    'data-ui-fab': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.data-extended]': 'resolvedExtended()',
    '[attr.data-hidden]': "visible() ? null : ''",
    '[attr.data-movable]': "movable() ? '' : null",
    '[attr.data-open]': "isOpen() ? '' : null",
    '[attr.data-placement]': 'resolvedPlacement()',
    '[attr.data-position]': 'resolvedPosition()',
    '[attr.data-shape]': 'shape() ?? defaults.shape',
    '[attr.data-size]': 'size() ?? defaults.size',
    '[attr.data-tone]': 'tone() ?? defaults.tone',
  },
})
export class SlFab {
  /** Whether the actions are open. Two-way, so a template may bind it directly. */
  readonly open = model(false);
  /** The place on the screen. Two-way, so a template may bind it directly. */
  readonly placement = model<FabPlacement | undefined>(undefined);

  readonly extended = input(undefined, { transform: extendedInput });
  /** A tick of 8 milliseconds as the actions open, a progress ends and a drag lands. */
  readonly haptics = input(undefined, { transform: optionalBoolean });
  /**
   * Leaves whole while the reader scrolls down, and is back once they scroll up
   * or stop. The label does not fold meanwhile.
   */
  readonly hideOnScroll = input(undefined, { transform: optionalBoolean });
  /** Words laid over the catalog of the language in force. */
  readonly messages = input<PartialMessages<FabMessages> | undefined>(undefined);
  /**
   * Lets the reader drag the button to another of six places, or move it with
   * the arrow keys. It stays on the screen and below an `slPageHeader`, held or
   * let go.
   */
  readonly movable = input(false, { transform: booleanAttribute });
  /** Opens the actions under a mouse too. A finger and the keyboard still press. */
  readonly openOnHover = input(false, { transform: booleanAttribute });
  readonly position = input<FabPosition | undefined>(undefined);
  /** How long the scroll rests before `hideOnScroll` brings the button back, in milliseconds. */
  readonly revealDelay = input(600, { transform: numberAttribute });
  /** What the reader scrolls, where the button is not written inside it. */
  readonly scroller = input<HTMLElement | ElementRef<HTMLElement> | null | undefined>(undefined);
  readonly shape = input<FabShape | undefined>(undefined);
  readonly size = input<FabSize | undefined>(undefined);
  readonly tone = input<FabTone | undefined>(undefined);
  /** `false` takes the button away in motion, and out of the tab order. */
  readonly visible = input(true, { transform: booleanAttribute });

  /** Before the actions open or close, with the reason, and `cancel()` to refuse it. */
  readonly openChangeRequest = output<FabOpenRequest>();
  /** Before the button takes another place, with the reason, and `cancel()` to refuse it. */
  readonly placementChangeRequest = output<FabPlacementRequest>();

  protected readonly defaults = injectFabDefaults();
  private readonly native: HTMLElement = inject(ElementRef).nativeElement;
  private readonly stack = viewChild.required<ElementRef<HTMLElement>>('stack');
  private entry: FabMenuEntry = 'first';

  /** The actions written in the family, once they are there. */
  readonly actions = signal<SlFabActions | null>(null);
  /** The family's words in the language in force, with this button's `messages` laid over them. */
  readonly t = injectMessages(fabMessages, this.messages);

  readonly isOpen = computed(() => this.actions() !== null && this.open());
  readonly resolvedPlacement = computed(() => this.placement() ?? this.defaults.placement);
  readonly resolvedHaptics = computed(() => this.haptics() ?? this.defaults.haptics);
  protected readonly resolvedExtended = computed(() => this.extended() ?? this.defaults.extended);
  protected readonly resolvedPosition = computed(() => this.position() ?? this.defaults.position);
  private readonly hides = computed(() => this.hideOnScroll() ?? this.defaults.hideOnScroll);
  private readonly hasActions = computed(() => this.actions() !== null);

  constructor() {
    /* Folds, leaves and rises with what happens around the button, and publishes the room it takes. */
    afterRenderEffect((onCleanup) => {
      this.resolvedPosition();
      const corner = createFab({
        foldOnScroll: this.resolvedExtended() === 'auto',
        hideOnScroll: this.hides(),
        revealDelay: this.revealDelay(),
        root: this.native,
        scroller: this.scrollerNode(),
      });

      onCleanup(corner.destroy);
    });

    afterRenderEffect((onCleanup) => {
      if (!this.movable()) return;

      const move = createFabMove({
        onLand: this.resolvedHaptics() ? tick : undefined,
        onMove: (next, reason, source) => this.move(next, reason, source),
        root: this.native,
        stack: this.stack().nativeElement,
      });

      onCleanup(move.destroy);
    });

    afterRenderEffect((onCleanup) => {
      if (!this.isOpen()) return;

      const close = untracked(() => this.listen());
      if (close !== undefined) onCleanup(close);
    });

    afterRenderEffect((onCleanup) => {
      if (!this.openOnHover() || !this.hasActions()) return;

      onCleanup(
        observeFabHover(this.stack().nativeElement, (next, source) => {
          this.request(next, 'pointer', source, 'none');
        }),
      );
    });
  }

  /** Asks the actions to open or close, and says where focus goes as they open. */
  request(next: boolean, reason: FabOpenReason, source?: Event, entry: FabMenuEntry = 'first') {
    if (next === this.isOpen()) return;

    const state = createControllable<boolean>({
      initial: this.isOpen(),
      onRequest: (request) => this.openChangeRequest.emit(request),
    });
    this.entry = entry;
    if (!state.request(next, reason, source)) return;

    this.open.set(next);
    if (next && this.resolvedHaptics() && reason !== 'programmatic') tick();
  }

  /** The element behind `scroller`, which may be a reference to one. */
  scrollerNode(): HTMLElement | null {
    const scroller = this.scroller();
    if (scroller == null) return null;

    return scroller instanceof ElementRef ? scroller.nativeElement : scroller;
  }

  /** The arrow keys, the ways out and the focus of the actions while they are open. */
  private listen() {
    const menu = this.native.querySelector<HTMLElement>('[data-part="actions"]');
    const button = this.native.querySelector<HTMLElement>('[data-part="button"]');
    if (menu === null || button === null) return undefined;

    const count = menu.querySelectorAll('[data-part="action"]').length;
    reportFab(
      count > MOST_ACTIONS,
      `slFabActions takes two to six actions and has ${count}: a longer list is navigation, and belongs to a sheet`,
    );
    const handle = createFabMenu({
      button,
      entry: this.entry,
      menu,
      onClose: (reason, source) => this.request(false, reason, source),
    });

    return () => {
      handle.destroy();
      if (menu.contains(menu.ownerDocument.activeElement)) button.focus({ preventScroll: true });
    };
  }

  private move(next: FabPlacement, reason: FabPlacementReason, source: Event) {
    const state = createControllable<FabPlacement>({
      initial: this.resolvedPlacement(),
      onRequest: (request) => this.placementChangeRequest.emit(request),
    });
    if (state.request(next, reason, source)) this.placement.set(next);
  }
}

function optionalBoolean(state: boolean | string | undefined) {
  return state === undefined ? undefined : booleanAttribute(state);
}

function extendedInput(state: FabExtended | string | undefined): FabExtended | undefined {
  return state === 'auto' ? state : optionalBoolean(state);
}
