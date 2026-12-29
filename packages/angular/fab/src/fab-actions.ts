import {
  booleanAttribute,
  computed,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
} from '@angular/core';
import type { AfterViewInit } from '@angular/core';

import { SlFab } from './fab';
import { SlFabIdFactory } from './fab-defaults';
import type { FabDirection } from './fab-defaults';

/**
 * Two to six actions that open from the button beside it, each an
 * `slFabAction`. They open away from the edge the button stands at, unless
 * `direction` says another way.
 */
@Directive({
  selector: 'div[slFabActions]',
  standalone: true,
  exportAs: 'slFabActions',
  host: {
    'data-part': 'actions',
    'data-part-actions': '',
    role: 'menu',
    tabindex: '-1',
    '[attr.aria-orientation]': 'orientation()',
    '[attr.data-direction]': 'side()',
    '[attr.data-open]': "fab.isOpen() ? '' : null",
    '[attr.id]': 'id()',
  },
})
export class SlFabActions {
  /** Whether a pressed action closes the actions. */
  readonly closeOnSelect = input(true, { transform: booleanAttribute });
  /** Defaults to away from the edge the button stands at. */
  readonly direction = input<FabDirection | undefined>(undefined);
  readonly id = input(inject(SlFabIdFactory).next('actions'));
  /** Dims the page under the open actions. */
  readonly scrim = input(false, { transform: booleanAttribute });

  protected readonly fab = inject(SlFab);

  protected readonly side = computed<FabDirection>(
    () => this.direction() ?? (this.fab.resolvedPlacement().startsWith('top') ? 'down' : 'up'),
  );
  protected readonly orientation = computed(() =>
    this.side() === 'up' || this.side() === 'down' ? 'vertical' : 'horizontal',
  );

  constructor() {
    this.fab.actions.set(this);
    inject(DestroyRef).onDestroy(() => this.fab.actions.set(null));
  }
}

/**
 * One of the actions: its icon in a circle and its label on a tag beside it.
 * On an `a` it is a link, and `routerLink` may stand on the same element.
 */
@Directive({
  selector: 'button[slFabAction], a[slFabAction]',
  standalone: true,
  exportAs: 'slFabAction',
  host: {
    'data-part': 'action',
    'data-part-action': '',
    role: 'menuitem',
    tabindex: '-1',
    '[attr.aria-disabled]': "disabled() ? 'true' : null",
    '[attr.data-disabled]': "disabled() ? '' : null",
    '[attr.type]': 'type',
  },
})
export class SlFabAction implements AfterViewInit {
  /** The press is refused and the action stays reachable. */
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly fab = inject(SlFab);
  private readonly native: HTMLElement = inject(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);
  private readonly isButton = this.native.tagName === 'BUTTON';

  protected readonly type = this.isButton ? 'button' : null;

  constructor() {
    /* Before every other listener of the action: `RouterLink` reads no refusal. */
    const refuse = (event: Event) => {
      if (!this.disabled()) return;

      event.preventDefault();
      event.stopImmediatePropagation();
    };
    this.native.addEventListener('click', refuse, true);
    this.destroyRef.onDestroy(() => this.native.removeEventListener('click', refuse, true));
  }

  /** After the view, so a `(click)` the application writes runs before the actions close. */
  ngAfterViewInit() {
    const select = (event: MouseEvent) => this.select(event);
    this.native.addEventListener('click', select);
    this.destroyRef.onDestroy(() => this.native.removeEventListener('click', select));
  }

  /** On a link, `defaultPrevented` is no refusal: a router prevents the navigation of every link it routes. */
  private select(event: MouseEvent) {
    if (event.defaultPrevented && this.isButton) return;
    if (this.fab.actions()?.closeOnSelect() === false) return;

    this.fab.request(false, 'select', event);
  }
}
