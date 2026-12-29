import {
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  model,
  output,
  ViewEncapsulation,
} from '@angular/core';
import { injectWritten, SlWrittenAttributes } from '@slotted/angular/host';
import { injectMessages } from '@slotted/angular/i18n';
import { tabBarMessages } from '@slotted/core/i18n';
import type { PartialMessages, TabBarMessages } from '@slotted/core/i18n';
import { createControllable } from '@slotted/core/state';
import { createTabBar } from '@slotted/core/tab-bar';
import type { TabBarHandle } from '@slotted/core/tab-bar';

import { injectTabBarDefaults } from './tab-bar-defaults';
import type {
  TabBarPosition,
  TabBarSize,
  TabBarValueReason,
  TabBarValueRequest,
  TabBarVariant,
} from './tab-bar-defaults';

/**
 * The three to five destinations of an application, at the bottom of the
 * screen: a navigation landmark around the application's own list of links.
 * Written last inside what scrolls, it holds at the bottom edge and takes its
 * own room at the end of the content.
 */
@Component({
  selector: '[slTabBar]',
  standalone: true,
  exportAs: 'slTabBar',
  template: '<ng-content />',
  styleUrl: '../../../styles/src/tab-bar/tab-bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [SlWrittenAttributes],
  host: {
    'data-ui': 'tab-bar',
    'data-ui-tab-bar': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.aria-label]': "ariaLabel() ?? t('navigation')",
    '[attr.data-material]': "resolvedMaterial() ? '' : null",
    '[attr.data-position]': 'resolvedPosition()',
    '[attr.data-size]': 'resolvedSize()',
    '[attr.data-variant]': 'resolvedVariant()',
  },
})
export class SlTabBar {
  /** The current destination's value. Two-way, so a template may bind it directly. */
  readonly value = model<string | null>(null);

  readonly size = input<TabBarSize | undefined>(undefined);
  readonly variant = input<TabBarVariant | undefined>(undefined);
  readonly position = input<TabBarPosition | undefined>(undefined);
  /** The ground lets the content through as it passes under the bar. */
  readonly material = input(undefined, { transform: optionalBoolean });
  /** Leaves while the reader scrolls down, and is back once they scroll up. */
  readonly hideOnScroll = input(undefined, { transform: optionalBoolean });
  /** The landmark's name, over the catalog's. */
  readonly ariaLabel = injectWritten('aria-label');
  /**
   * Words laid over the catalog of the language in force: the landmark's name
   * (`navigation`) and the last item (`more`). An `aria-label` still wins.
   */
  readonly messages = input<PartialMessages<TabBarMessages> | undefined>(undefined);

  /** Before the current destination moves, with the reason, and `cancel()` to refuse it. */
  readonly valueChangeRequest = output<TabBarValueRequest>();

  private readonly defaults = injectTabBarDefaults();
  private readonly native: HTMLElement = inject(ElementRef).nativeElement;
  private engine: TabBarHandle | null = null;

  /** The family's words in the language in force, with this bar's `messages` laid over them. */
  readonly t = injectMessages(tabBarMessages, this.messages);

  readonly resolvedSize = computed(() => this.size() ?? this.defaults.size);
  protected readonly resolvedVariant = computed(() => this.variant() ?? this.defaults.variant);
  protected readonly resolvedPosition = computed(() => this.position() ?? this.defaults.position);
  protected readonly resolvedMaterial = computed(() => this.material() ?? this.defaults.material);
  private readonly hides = computed(() => this.hideOnScroll() ?? this.defaults.hideOnScroll);

  constructor() {
    afterRenderEffect((onCleanup) => {
      this.resolvedPosition();
      const engine = createTabBar({ root: this.native, hideOnScroll: this.hides() });
      this.engine = engine;

      onCleanup(() => {
        this.engine = null;
        engine.destroy();
      });
    });

    /* Another section opened: the reader sees where they are. */
    effect(() => {
      this.value();
      this.engine?.show();
    });
  }

  /** Asks the current destination to move. */
  select(next: string, reason: TabBarValueReason, source?: unknown) {
    const state = createControllable<string | null>({
      initial: this.value(),
      onRequest: (request) => this.valueChangeRequest.emit(request),
    });
    if (state.request(next, reason, source)) this.value.set(next);
  }
}

function optionalBoolean(state: boolean | string | undefined) {
  return state === undefined ? undefined : booleanAttribute(state);
}
