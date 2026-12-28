import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import {
  SlDrawer,
  SlDrawerBody,
  SlDrawerHeader,
  SlDrawerResizer,
  SlDrawerTitle,
} from '@slotted/angular/drawer';
import type { DrawerChangeRequest } from '@slotted/angular/drawer';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { createControllable } from '@slotted/core/state';
import { observeCurrent } from '@slotted/core/tab-bar';

import { SlTabBar } from './tab-bar';
import type { TabBarOpenReason, TabBarOpenRequest } from './tab-bar-defaults';
import { activationReason, opensElsewhere, SlTabBarIcon, SlTabBarLabel } from './tab-bar-parts';

/**
 * The last item of a bar with more destinations than it shows: a button that
 * opens the others in a bottom sheet. It is drawn current while the current
 * destination is one of them. A `slTabBarIcon` written in it takes the place of
 * the three dots, and a `slTabBarBadge` says what waits behind it.
 */
@Component({
  selector: 'li[slTabBarMore]',
  standalone: true,
  exportAs: 'slTabBarMore',
  imports: [
    SlDrawer,
    SlDrawerBody,
    SlDrawerHeader,
    SlDrawerResizer,
    SlDrawerTitle,
    SlGlyph,
    SlIcon,
    SlTabBarIcon,
    SlTabBarLabel,
  ],
  template: `
    <button
      #trigger
      type="button"
      data-part="link"
      data-part-link=""
      aria-haspopup="dialog"
      [attr.aria-controls]="drawer.panelId"
      [attr.aria-expanded]="open()"
      [attr.data-current]="current() ? '' : null"
      [attr.data-open]="open() ? '' : null"
      [id]="drawer.triggerId"
      (click)="press($event)"
    >
      <ng-content select="[slTabBarIcon]">
        <span slTabBarIcon>
          <span slIcon><svg slGlyph name="ellipsis"></svg></span>
        </span>
      </ng-content>
      <span slTabBarLabel>{{ bar.t('more') }}</span>
      <ng-content select="[slTabBarBadge]" />
    </button>

    <sl-drawer
      #drawer
      mount="eager"
      side="bottom"
      [open]="open()"
      (openChangeRequest)="fromDrawer($event)"
    >
      <div slDrawerResizer></div>
      <header slDrawerHeader>
        <h2 slDrawerTitle>{{ bar.t('more') }}</h2>
      </header>
      <div slDrawerBody>
        <ng-content />
      </div>
    </sl-drawer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { 'data-part': 'more', 'data-part-more': '' },
})
export class SlTabBarMore {
  /** Whether the sheet is open. Two-way, so a template may bind it directly. */
  readonly open = model(false);
  /**
   * Classes of the sheet. It stands outside the bar, so a variable written on
   * the bar does not reach its rows.
   */
  readonly panelClass = input('');

  /** Before the sheet opens or closes, with the reason, and `cancel()` to refuse it. */
  readonly openChangeRequest = output<TabBarOpenRequest>();

  protected readonly bar = inject(SlTabBar);
  /** Whether the current destination is one of the sheet's: its list says so. */
  readonly current = signal(false);

  private readonly drawerRef = viewChild.required(SlDrawer);
  private readonly triggerRef = viewChild.required<ElementRef<HTMLElement>>('trigger');

  constructor() {
    effect(() => this.drawerRef().triggerNode.set(this.triggerRef().nativeElement));

    effect((onCleanup) => {
      const panel = this.drawerRef().panel;
      const classes = this.panelClass().split(/\s+/).filter(Boolean);
      panel?.classList.add(...classes);

      onCleanup(() => panel?.classList.remove(...classes));
    });
  }

  /** Asks the sheet to open or close, and answers whether the move stands. */
  request(next: boolean, reason: TabBarOpenReason, source?: unknown): boolean {
    if (next === this.open()) return true;

    const state = createControllable<boolean>({
      initial: this.open(),
      onRequest: (request) => this.openChangeRequest.emit(request),
    });
    const moved = state.request(next, reason, source);
    if (moved) this.open.set(next);

    return moved;
  }

  protected press(event: MouseEvent) {
    this.request(!this.open(), activationReason(event), event);
  }

  /** What the drawer asks is asked of the application first, and a refusal here refuses it there. */
  protected fromDrawer(request: DrawerChangeRequest) {
    if (!this.request(request.value, request.reason, request.source)) request.cancel();
  }
}

/** The destinations of the sheet, one row each, as `slTabBarItem`. */
@Directive({
  selector: 'ul[slTabBarMoreList]',
  standalone: true,
  host: {
    'data-ui': 'tab-bar',
    'data-ui-tab-bar': '',
    'data-part': 'more-list',
    'data-part-more-list': '',
    '[attr.data-size]': 'bar.resolvedSize()',
    '(click)': 'select($event)',
  },
})
export class SlTabBarMoreList {
  protected readonly bar = inject(SlTabBar);
  private readonly more = inject(SlTabBarMore);

  constructor() {
    const native: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      destroyRef.onDestroy(observeCurrent(native, (current) => this.more.current.set(current)));
    });
  }

  /** A destination was chosen. The press on a disabled one never gets here. */
  protected select(event: MouseEvent) {
    const link = (event.target as Element).closest('[data-part-link]');
    if (link !== null && !opensElsewhere(event)) this.more.request(false, 'select', event);
  }
}
