import {
  afterRenderEffect,
  booleanAttribute,
  Directive,
  ElementRef,
  inject,
  input,
  model,
  output,
  untracked,
} from '@angular/core';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';
import { createSwipeReveal } from '@slotted/core/swipe';
import type { SwipeRevealHandle, SwipeSide } from '@slotted/core/swipe';

import type { ListItemTone } from './list-item-defaults';
import { checkSwipeAlternative } from './list-item-nesting';

/** The edge of the row the swipe actions come from. */
export type ListItemSwipeSide = SwipeSide;

/** Why a strip of swipe actions opened or closed. */
export type ListItemSwipeReason = Extract<
  ChangeRequest<unknown>['reason'],
  'swipe' | 'select' | 'outsidePress' | 'escape' | 'scroll' | 'resize' | 'programmatic'
>;

/** What `openChangeRequest` emits: the reason, the event, and `cancel()` to refuse the move. */
export type ListItemSwipeRequest = Omit<ChangeRequest<boolean>, 'reason'> & {
  readonly reason: ListItemSwipeReason;
};

/**
 * The actions a finger pulls out from an edge of the row, one strip per side.
 * It is a direct child of the row, after its other parts. A swipe is a
 * shortcut: the row offers the same actions in `slListItemActions`.
 */
@Directive({
  selector: 'div[slListItemSwipe]',
  standalone: true,
  exportAs: 'slListItemSwipe',
  host: {
    'data-part': 'swipe',
    'data-part-swipe': '',
    '[attr.data-side]': 'side()',
    '[attr.inert]': "open() ? null : ''",
  },
})
export class SlListItemSwipe {
  /** Whether the strip is open. Two-way, so a template may bind it directly. */
  readonly open = model(false);
  /** The edge the actions come from. */
  readonly side = input<ListItemSwipeSide>('end');
  /** Whether a swipe across the row runs the outermost action. */
  readonly fullSwipe = input(false, { transform: booleanAttribute });

  /** Before the strip opens or closes, with the reason, and `cancel()` to refuse it. */
  readonly openChangeRequest = output<ListItemSwipeRequest>();

  private readonly panel = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private engine: SwipeRevealHandle | null = null;

  constructor() {
    afterRenderEffect((onCleanup) => {
      const side = this.side();
      const row = this.panel.closest<HTMLElement>('[data-ui="list-item"]');
      if (row === null) return;

      checkSwipeAlternative(row);
      const engine = createSwipeReveal({
        row,
        panel: this.panel,
        side,
        open: untracked(this.open),
        fullSwipe: () => this.fullSwipe(),
        request: (next, reason, source) => this.request(next, reason, source),
      });
      this.engine = engine;

      onCleanup(() => {
        engine.destroy();
        this.engine = null;
      });
    });

    afterRenderEffect(() => {
      const open = this.open();
      this.engine?.sync(open);
    });
  }

  private request(next: boolean, reason: ChangeReason, source: Event) {
    const state = createControllable<boolean>({
      initial: this.open(),
      onRequest: (request) => this.openChangeRequest.emit(request as ListItemSwipeRequest),
    });
    if (state.request(next, reason, source)) this.open.set(next);
  }
}

/** One action of the strip. `(click)` is its one handler, for a press and for a full swipe. */
@Directive({
  selector: 'button[slListItemSwipeAction]',
  standalone: true,
  exportAs: 'slListItemSwipeAction',
  host: {
    type: 'button',
    'data-part': 'swipe-action',
    'data-part-swipe-action': '',
    '[attr.data-removes]': "removes() ? '' : null",
    '[attr.data-tone]': 'tone()',
  },
})
export class SlListItemSwipeAction {
  readonly tone = input<ListItemTone>('secondary');
  /** The action takes the row out of its list: the row leaves before `(click)` is called. */
  readonly removes = input(false, { transform: booleanAttribute });
}
