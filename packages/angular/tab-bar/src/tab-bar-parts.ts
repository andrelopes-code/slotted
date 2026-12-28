import {
  type AfterViewInit,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { SlBadge } from '@slotted/angular/badge';
import type {
  BadgeLive,
  BadgeShape,
  BadgeSize,
  BadgeTone,
  BadgeVariant,
} from '@slotted/angular/badge';

import { SlTabBar } from './tab-bar';

/** The destinations, in equal columns. */
@Directive({
  selector: 'ul[slTabBarList]',
  standalone: true,
  host: { 'data-part': 'list', 'data-part-list': '' },
})
export class SlTabBarList {}

/** One destination: what names it, and its states. Its link is `slTabBarLink`. */
@Directive({
  selector: 'li[slTabBarItem]',
  standalone: true,
  exportAs: 'slTabBarItem',
  host: { 'data-part': 'item', 'data-part-item': '' },
})
export class SlTabBarItem {
  /** What the bar's `value` names this destination by. */
  readonly value = input<string | undefined>(undefined);
  /** Wins over the bar's `value`. A router that writes `aria-current` itself needs neither. */
  readonly current = input(undefined, {
    transform: (state: boolean | string | undefined) =>
      state === undefined ? undefined : booleanAttribute(state),
  });
  /** The press is refused and the destination stays reachable. */
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly bar = inject(SlTabBar);

  readonly isCurrent = computed(
    () => this.current() ?? (this.value() !== undefined && this.bar.value() === this.value()),
  );
}

/**
 * The link of a destination, or a button where the application routes in state.
 * `routerLink` and `routerLinkActive` stand on the same element. Inside
 * `slTabBarMore` it is a row of the sheet, and a press closes the sheet.
 */
@Directive({
  selector: 'a[slTabBarLink], button[slTabBarLink]',
  standalone: true,
  host: {
    'data-part': 'link',
    'data-part-link': '',
    '[attr.aria-current]': "item.isCurrent() ? 'page' : null",
    '[attr.aria-disabled]': "item.disabled() ? 'true' : null",
    '[attr.data-current]': "item.isCurrent() ? '' : null",
    '[attr.data-disabled]': "item.disabled() ? '' : null",
    '[attr.type]': 'type',
  },
})
export class SlTabBarLink implements AfterViewInit {
  protected readonly item = inject(SlTabBarItem);
  private readonly bar = inject(SlTabBar);
  private readonly native: HTMLElement = inject(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  protected readonly type = this.native.tagName === 'BUTTON' ? 'button' : null;

  constructor() {
    /* Before every other listener of the link: `RouterLink` reads no refusal, so a disabled
       destination is one whose press never reaches it. */
    const refuse = (event: Event) => {
      if (!this.item.disabled()) return;

      event.preventDefault();
      event.stopImmediatePropagation();
    };
    this.native.addEventListener('click', refuse, true);
    this.destroyRef.onDestroy(() => this.native.removeEventListener('click', refuse, true));
  }

  /** After the view, so a `(click)` the application writes runs before the value moves. */
  ngAfterViewInit() {
    const follow = (event: MouseEvent) => this.follow(event);
    this.native.addEventListener('click', follow);
    this.destroyRef.onDestroy(() => this.native.removeEventListener('click', follow));
  }

  /** `defaultPrevented` is no refusal here: a router prevents the navigation of every link it routes. */
  private follow(event: MouseEvent) {
    const value = this.item.value();
    if (value === undefined || opensElsewhere(event)) return;

    this.bar.select(value, activationReason(event), event);
  }
}

/**
 * The mark of a destination. Two glyphs with `data-when="rest"` and
 * `data-when="current"` draw the outline and the filled artwork.
 */
@Directive({
  selector: '[slTabBarIcon]',
  standalone: true,
  host: { 'aria-hidden': 'true', 'data-part': 'icon', 'data-part-icon': '' },
})
export class SlTabBarIcon {}

/** One or two words, on one line. */
@Directive({
  selector: '[slTabBarLabel]',
  standalone: true,
  host: { 'data-part': 'label', 'data-part-label': '' },
})
export class SlTabBarLabel {}

/**
 * A count, a word or a dot on the shoulder of the icon. Written after the
 * label, it is read after it: what the number counts is `slVisuallyHidden`
 * content of the badge.
 */
@Component({
  selector: '[slTabBarBadge]',
  standalone: true,
  imports: [SlBadge],
  /* The space keeps the label and the count two words in the name of the link. */
  template: `&ngsp;<span
      slBadge
      [count]="count()"
      [live]="live()"
      [locale]="locale()"
      [max]="max()"
      [shape]="shape()"
      [showZero]="showZero()"
      [size]="size()"
      [tone]="tone()"
      [variant]="variant()"
      ><ng-content
    /></span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { 'data-part': 'badge', 'data-part-badge': '' },
})
export class SlTabBarBadge {
  readonly count = input<number | undefined>(undefined);
  /** The largest count written in full; `false` removes the ceiling. */
  readonly max = input<number | false | undefined>(undefined);
  readonly showZero = input(false, { transform: booleanAttribute });
  readonly shape = input<BadgeShape | undefined>(undefined);
  readonly size = input<BadgeSize>('sm');
  readonly tone = input<BadgeTone>('danger');
  readonly variant = input<BadgeVariant>('solid');
  readonly live = input<BadgeLive>('off');
  readonly locale = input<string | undefined>(undefined);
}

/** A press that opens another tab or window leaves this page where it is. */
export function opensElsewhere(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey;
}

/** A click the keyboard makes reports no detail; a pointer's reports the count. */
export function activationReason(event: MouseEvent) {
  return event.detail === 0 ? ('keyboard' as const) : ('pointer' as const);
}
