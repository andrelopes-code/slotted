import { isPlatformBrowser, NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  output,
  PLATFORM_ID,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import type { OnInit } from '@angular/core';
import { injectMessages } from '@slotted/angular/i18n';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlLoader } from '@slotted/angular/progress-indicator';
import type { GlyphName } from '@slotted/angular/icon';
import { standOverLayers } from '@slotted/core/dismissable-layer';
import { SHEET_QUERY, watchMedia } from '@slotted/core/extent';
import { createRemovalFocus } from '@slotted/core/focus';
import { type PartialMessages, toastMessages, type ToastMessages } from '@slotted/core/i18n';
import { observeKeyboardInset } from '@slotted/core/measure';
import { createPortalRoot } from '@slotted/core/portal';
import { createPresence } from '@slotted/core/presence';
import {
  attachToastSwipe,
  createToastStore,
  focusAfterToasts,
  observeToastPile,
  pileIndices,
} from '@slotted/core/toast';
import type { ChangeRequest } from '@slotted/core/state';
import type { ToastMessage, ToastStore } from '@slotted/core/toast';

import { injectToastDefaults, SlToastService } from './toast-defaults';
import type {
  ToastAttach,
  ToastContent,
  ToastPlacement,
  ToastStacking,
  ToastTone,
} from './toast-defaults';

/**
 * The glyph each tone draws: `specs/components/toast/contract.json` holds the
 * map, and the binding draws it because a stylesheet paints no icon.
 */
const TONE_GLYPH: Record<ToastTone, GlyphName | null> = {
  accent: 'status-info',
  secondary: null,
  info: 'status-info',
  success: 'status-success',
  warning: 'status-warning',
  danger: 'status-danger',
};

/**
 * One message: everything about it that is behavior rather than markup.
 *
 * It is a directive rather than a component so a page that writes its own list
 * — from `SlToastService.visible()` and nothing else — gets the timer, the
 * exit, the swipe and the keyboard by putting one attribute on its own `li`.
 */
@Directive({
  selector: 'li[slToastItem]',
  standalone: true,
  exportAs: 'slToastItem',
  host: {
    'data-part': 'item',
    'data-part-item': '',
    tabindex: '-1',
    '[attr.data-tone]': 'tone()',
    '[attr.data-variant]': 'variant()',
    '[attr.data-open]': "isOpen() ? '' : null",
    '[attr.data-loading]': "message().loading ? '' : null",
    '[style.--slotted-toast-index]': 'index()',
    '[style.--slotted-toast-duration]': 'durationValue()',
    '(keydown)': 'onKeyDown($event)',
  },
})
export class SlToastItem {
  readonly message = input.required<ToastMessage<ToastContent>>({ alias: 'slToastItem' });
  /** How far this message is from the front of the pile. The stylesheet reads it. */
  readonly index = input(0, { alias: 'slToastItemIndex' });

  private readonly region = inject(SlToastRegion);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  /**
   * The message's own injector, handed to a page's body template so the parts
   * inside it — the mark's glyph above all — read this message and not the
   * place the template was declared.
   */
  readonly injector = inject(Injector);

  private readonly status = signal<'entering' | 'open' | 'exiting' | 'unmounted'>('entering');

  readonly tone = computed(() => this.message().data.tone ?? this.region.defaults.tone);
  /**
   * The glyph the tone's mark draws: none while a promise is in flight, when
   * the mark is `progress-indicator`'s contained loader, and none for
   * `secondary`, a neutral message with no severity to state.
   */
  readonly mark = computed<GlyphName | null>(() =>
    this.message().loading ? null : TONE_GLYPH[this.tone()],
  );
  protected readonly variant = computed(
    () => this.message().data.variant ?? this.region.defaults.variant,
  );
  protected readonly isOpen = computed(() => this.status() === 'open');
  protected readonly durationValue = computed(() => {
    const duration = this.message().duration;
    return duration > 0 ? `${duration}ms` : null;
  });

  /**
   * `packages/core/src/presence` reads the exit the stylesheet declares and
   * completes it on a timer when the browser never reports one — a backgrounded
   * tab, a `display: none` ancestor. Ark guesses two hundred milliseconds
   * instead, and a message caught by any of those cases never leaves.
   */
  private readonly presence = createPresence({
    initialPresent: true,
    skipInitialAnimation: false,
    onStatusChange: (next) => this.status.set(next),
    onExitComplete: () => this.region.store.remove(this.message().id),
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    this.presence.setNode(this.host.nativeElement);
    effect(() => {
      this.presence.request(this.message().status !== 'closing', 'programmatic');
    });
    destroyRef.onDestroy(() => this.presence.destroy());

    /* The handle reads the region on every press, so a region that turns the
       swipe off, or moves, needs no new handle. */
    afterNextRender(() => {
      const detach = attachToastSwipe(this.host.nativeElement, {
        enabled: () => this.region.resolvedSwipe(),
        placement: () => this.region.resolvedPlacement(),
        threshold: () => this.region.defaults.swipeThreshold,
        onDismiss: () => this.region.store.dismiss(this.message().id, 'pointer'),
      });
      destroyRef.onDestroy(detach);
    });
  }

  protected onKeyDown(event: KeyboardEvent) {
    if (event.defaultPrevented || event.key !== 'Escape') return;
    /* Only the message the keyboard is in: a page whose dialog is open keeps
       its own Escape. The default is the platform's close request, which would
       reach the dialog. */
    event.preventDefault();
    event.stopPropagation();
    this.region.store.dismiss(this.message().id, 'escape');
  }
}

/**
 * The place transient messages appear, and the only part of this family a page
 * renders directly.
 *
 * **It is a landmark, not a live region.** A live role on a box holding a Close
 * and an Undo is read with both buttons inside the sentence, and a region
 * created in the same task as its text is silent under ARIA 1.2 §6.4. The words
 * are spoken by `packages/core/src/live-announcer`; this element is what a
 * reader navigates to, with the hotkey or with their own landmark list.
 *
 * **It never takes focus.** The APG's Alert pattern is explicit that an
 * arriving message must not affect the keyboard, and the whole of this family's
 * claim on it is one key the reader presses.
 */
@Component({
  selector: 'sl-toast-region',
  standalone: true,
  exportAs: 'slToastRegion',
  imports: [NgTemplateOutlet, SlGlyph, SlIcon, SlLoader, SlToastItem],
  template: `<section
    #layer
    data-part="root"
    data-part-root=""
    data-ui="toast"
    data-ui-toast=""
    role="region"
    tabindex="-1"
    [attr.aria-label]="t('label')"
    [attr.data-attach]="resolvedAttach()"
    [attr.data-expanded]="expanded() ? '' : null"
    [attr.data-placement]="resolvedPlacement()"
    [attr.data-stacking]="resolvedStacking()"
    [attr.data-swipe]="resolvedSwipe()"
    [style.--slotted-toast-count]="visible().length"
    [style.--slotted-toast-play-state]="paused() ? 'paused' : 'running'"
    (focusin)="onFocus(true)"
    (focusout)="onFocusOut($event)"
    (pointerenter)="onPointer($event, true)"
    (pointerleave)="onPointer($event, false)"
  >
    <ol data-part="list" data-part-list="">
      @for (message of visible(); track message.id; let index = $index) {
        <li
          [slToastItem]="message"
          [slToastItemIndex]="indices()[index] ?? index"
          #item="slToastItem"
        >
          @if (message.data.body; as body) {
            <ng-container
              [ngTemplateOutlet]="body"
              [ngTemplateOutletContext]="{ $implicit: message }"
              [ngTemplateOutletInjector]="item.injector"
            />
          } @else {
            @if (!message.data.hideIcon && (message.loading || item.mark())) {
              <span aria-hidden="true" data-part="icon" data-part-icon="">
                @if (message.loading) {
                  <div
                    slLoader
                    contained
                    decorative
                    [delay]="0"
                    [minDuration]="0"
                    [tone]="item.tone()"
                  ></div>
                } @else if (item.mark(); as glyph) {
                  <span slIcon><svg slGlyph [name]="glyph" solid></svg></span>
                }
              </span>
            }
            <div data-part="content" data-part-content="">
              @if (message.data.title) {
                <div data-part="title" data-part-title="">{{ message.data.title }}</div>
              }
              @if (message.data.description) {
                <p data-part="description" data-part-description="">
                  {{ message.data.description }}
                </p>
              }
            </div>
            @if (message.data.dismissible ?? defaults.dismissible) {
              <button
                type="button"
                data-part="close"
                data-part-close=""
                [attr.aria-label]="t('close')"
                (click)="store.dismiss(message.id, 'dismiss')"
              >
                <span slIcon><svg slGlyph name="x"></svg></span>
              </button>
            }
            @if (message.data.actions; as actions) {
              <div data-part="actions" data-part-actions="">
                <ng-container
                  [ngTemplateOutlet]="actions"
                  [ngTemplateOutletContext]="{ $implicit: message }"
                />
              </div>
            }
            @if ((message.data.progress ?? defaults.progress) && message.duration > 0) {
              <div aria-hidden="true" data-part="progress" data-part-progress=""></div>
            }
          }
        </li>
      }
    </ol>
  </section>`,
  styleUrl: '../../../styles/src/toast/toast.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { '[style.display]': '"contents"' },
})
export class SlToastRegion implements OnInit {
  /** Defaults to the token, then to `bottom-end`. */
  readonly placement = input<ToastPlacement | undefined>(undefined);
  /** Defaults to the token, then to `portal`. */
  readonly attach = input<ToastAttach | undefined>(undefined);
  /** Defaults to the token, then to `auto`: the pile on a phone, the column elsewhere. */
  readonly stacking = input<ToastStacking | undefined>(undefined);
  readonly swipe = input<boolean | undefined, boolean | string | undefined>(undefined, {
    transform: (value) => (value === undefined ? undefined : booleanAttribute(value)),
  });
  readonly limit = input<number | undefined>(undefined);
  readonly duration = input<number | undefined>(undefined);
  readonly pauseOnHover = input<boolean | undefined, boolean | string | undefined>(undefined, {
    transform: (value) => (value === undefined ? undefined : booleanAttribute(value)),
  });
  readonly pauseWhenHidden = input<boolean | undefined, boolean | string | undefined>(undefined, {
    transform: (value) => (value === undefined ? undefined : booleanAttribute(value)),
  });
  /** The key that moves focus into the region. Defaults to the token. */
  readonly hotkey = input<string | undefined>(undefined);
  /**
   * Words laid over the catalog of the language in force, key by key: the name
   * a reader finds the region by (`label`) and what each close control
   * announces (`close`).
   */
  readonly messages = input<PartialMessages<ToastMessages> | undefined>(undefined);
  /** The element a portalled region is placed inside. */
  readonly container = input<Element | null | undefined>(undefined);
  /** The queue the page owns. Present at all decides the mode for good. */
  readonly toasts = input<readonly ToastMessage<ToastContent>[] | undefined>(undefined);
  /** The messages the queue starts with, read once. */
  readonly defaultToasts = input<readonly ToastMessage<ToastContent>[]>([]);

  readonly toastsChange = output<readonly ToastMessage<ToastContent>[]>();
  /** Asked before the list moves, with the reason and the event. Can be cancelled. */
  readonly toastsChangeRequest = output<ChangeRequest<readonly ToastMessage<ToastContent>[]>>();

  readonly defaults = injectToastDefaults();
  /** The family's words in the language in force, with this region's `messages` laid over them. */
  readonly t = injectMessages(toastMessages, this.messages);
  private readonly service = inject(SlToastService);
  private readonly layer = viewChild.required<ElementRef<HTMLElement>>('layer');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  /**
   * A region the page's own array feeds cannot share the injected service: the
   * mode is decided once, for the life of the store, and the service's store is
   * uncontrolled by construction. The input that decides is not bound while the
   * constructor runs, so the store is chosen when the region initializes.
   */
  private ownStore: ToastStore<ToastContent> | null = null;
  private stop = () => {};

  store: ToastStore<ToastContent> = this.service.store;

  private readonly snapshot = signal(this.store.snapshot);

  readonly visible = computed(() => this.snapshot().visible);
  readonly queued = computed(() => this.snapshot().queued);
  readonly paused = computed(() => this.snapshot().paused);
  /** How far each message is from the front, over the messages that stay. */
  readonly indices = computed(() =>
    pileIndices(this.visible().map((message) => message.status === 'closing')),
  );

  readonly resolvedPlacement = computed(() => this.placement() ?? this.defaults.placement);
  readonly resolvedAttach = computed(() => this.attach() ?? this.defaults.attach);
  /** Whether the screen is a phone's, for `stacking="auto"`. */
  private readonly phone = signal(false);
  /* `auto` is a pile on a phone, where a column of messages fills the screen. */
  readonly resolvedStacking = computed(() => {
    const stacking = this.stacking() ?? this.defaults.stacking;
    if (stacking !== 'auto') return stacking;
    return this.phone() ? 'stack' : 'list';
  });
  readonly resolvedSwipe = computed(() => this.swipe() ?? this.defaults.swipe);
  readonly resolvedHotkey = computed(() => this.hotkey() ?? this.defaults.hotkey);

  /**
   * The reader's hand and keyboard in the region: the two pause conditions the
   * store cannot see for itself. The third — a hidden document — is the
   * store's own. Each holds the clock. A finger does not open the pile: it is
   * on the message to swipe it, and a pile that opened under it moved every
   * other message while one was being thrown. A tap focuses the message, and
   * focus opens it.
   */
  private readonly reach = signal({ hover: false, touch: false, focus: false });
  readonly expanded = computed(() => {
    const { hover, touch, focus } = this.reach();
    return this.paused() && (hover || focus || !touch);
  });
  /** Where the keyboard was before the hotkey moved it into the region. */
  private cameFrom: HTMLElement | null = null;

  constructor() {
    effect(() => {
      this.store.configure({
        limit: this.limit() ?? this.defaults.limit,
        duration: this.duration() ?? this.defaults.duration,
        pauseOnHover: this.pauseOnHover() ?? this.defaults.pauseOnHover,
        pauseWhenHidden: this.pauseWhenHidden() ?? this.defaults.pauseWhenHidden,
      });
    });

    effect(() => {
      const owned = this.toasts();
      if (owned !== undefined) this.store.sync(owned);
    });

    afterNextRender(() => {
      this.destroyRef.onDestroy(watchMedia(SHEET_QUERY, (matches) => this.phone.set(matches)));
    });

    /**
     * What the virtual keyboard covers, on the region: a message at the bottom
     * of the screen stands above the keys, not under them. A region inside a
     * panel has no keyboard under it.
     */
    effect((onCleanup) => {
      const section = this.layer().nativeElement;
      if (!this.browser || this.resolvedAttach() === 'inline') return;

      const stop = observeKeyboardInset(section.ownerDocument.defaultView, (pixels) => {
        if (pixels === 0) section.style.removeProperty('--slotted-keyboard-inset');
        else section.style.setProperty('--slotted-keyboard-inset', `${String(pixels)}px`);
      });
      onCleanup(() => {
        stop();
        section.style.removeProperty('--slotted-keyboard-inset');
      });
    });

    /**
     * A portalled region inherits nothing from where it was written, so the
     * layer carries the theme, the scheme, the density and the direction of the
     * host it came from. Every surveyed implementation loses them.
     *
     * Only in the browser, as the focus effects below: the server's document is
     * not the page. The region is drawn in its host there, where hydration
     * expects the view's nodes, and nothing on the server holds focus.
     */
    effect((onCleanup) => {
      const section = this.layer().nativeElement;
      if (this.resolvedAttach() !== 'portal' || !this.browser) return;

      const handle = createPortalRoot({
        origin: this.host.nativeElement,
        container: this.container() ?? null,
      });
      handle.container?.append(section);
      onCleanup(() => {
        /* Back where Angular expects it before the layer goes, so the view's
           own teardown removes a node whose parent it still knows. */
        this.host.nativeElement.append(section);
        handle.release();
      });
    });

    /**
     * A message answers what the reader did inside a dialog, so the region
     * stands over every modal layer as it is drawn: it is not inert, and a
     * press in it closes none. A region inside a panel is a part of that panel.
     * After the effect that moves it, and again when it moves.
     */
    effect((onCleanup) => {
      const section = this.layer().nativeElement;
      this.container();
      if (!this.browser || this.resolvedAttach() === 'inline') return;

      onCleanup(standOverLayers(section));
    });

    /**
     * Where the keyboard goes when the message it was in is taken away — the
     * next message, then the element focus came from, or the modal layer over
     * the page. Only React Aria answers it at all, and only for its own close
     * button.
     */
    effect((onCleanup) => {
      const section = this.layer().nativeElement;
      if (!this.browser) return;
      const handle = createRemovalFocus(section, {
        itemSelector: '[data-part="item"]',
        fallback: () => focusAfterToasts(section, this.cameFrom),
      });
      onCleanup(() => handle.destroy());
    });

    /** The one key this family binds, and the only thing that moves focus here. */
    effect((onCleanup) => {
      const section = this.layer().nativeElement;
      const doc = section.ownerDocument;
      const hotkey = this.resolvedHotkey();
      if (!this.browser) return;

      const onKeyDown = (event: KeyboardEvent) => {
        const parts = hotkey.toLowerCase().split('+');
        const key = parts.at(-1) ?? '';
        const wants = (name: string) => parts.includes(name);
        if (
          event.key.toLowerCase() !== key ||
          event.altKey !== wants('alt') ||
          event.ctrlKey !== wants('ctrl') ||
          event.shiftKey !== wants('shift') ||
          event.metaKey !== wants('meta')
        ) {
          return;
        }

        const first = section.querySelector<HTMLElement>('[data-part="item"]');
        if (!first) return;
        event.preventDefault();
        const active = doc.activeElement;
        this.cameFrom = active instanceof HTMLElement && !section.contains(active) ? active : null;
        first.focus();
      };

      doc.addEventListener('keydown', onKeyDown);
      onCleanup(() => doc.removeEventListener('keydown', onKeyDown));
    });

    /**
     * Measured in both arrangements: every message is positioned, and a
     * message that has not been measured has no place.
     *
     * After render rather than as an `effect`: a component's effect runs
     * before its view is refreshed, so the messages that just arrived were not
     * in the list yet and were never measured.
     */
    afterRenderEffect((onCleanup) => {
      const section = this.layer().nativeElement;
      const leaving = this.visible().map((message) => message.status === 'closing');
      onCleanup(observeToastPile(section, leaving));
    });

    this.destroyRef.onDestroy(() => {
      this.stop();
      this.ownStore?.destroy();
    });
  }

  ngOnInit() {
    const owned = this.toasts();
    if (owned !== undefined) {
      this.ownStore = createToastStore<ToastContent>({ toasts: owned });
      this.store = this.ownStore;
    }

    const stopSnapshot = this.store.subscribe(() => this.snapshot.set(this.store.snapshot));
    const stopRequests = this.store.onRequest((request) => {
      this.toastsChangeRequest.emit(request);
      if (!request.cancelled) this.toastsChange.emit(request.value);
    });
    this.stop = () => {
      stopSnapshot();
      stopRequests();
    };
    this.snapshot.set(this.store.snapshot);

    if (owned === undefined) for (const message of this.defaultToasts()) this.store.show(message);
  }

  /** Sends the keyboard to the newest message. The family never does it alone. */
  focus() {
    this.layer().nativeElement.querySelector<HTMLElement>('[data-part="item"]')?.focus();
  }

  protected onPointer(event: PointerEvent, inside: boolean) {
    const key = event.pointerType === 'touch' ? 'touch' : 'hover';
    this.reachTo({ [key]: inside });
  }

  protected onFocus(inside: boolean) {
    this.reachTo({ focus: inside });
  }

  protected onFocusOut(event: FocusEvent) {
    const next = event.relatedTarget;
    if (next instanceof Node && this.layer().nativeElement.contains(next)) return;
    this.reachTo({ focus: false });
  }

  /** Reported at once, not on the next render: the clock is running meanwhile. */
  private reachTo(change: Partial<{ hover: boolean; touch: boolean; focus: boolean }>) {
    const next = { ...this.reach(), ...change };
    this.reach.set(next);
    this.store.setInteracting(next.hover || next.touch || next.focus);
  }
}
