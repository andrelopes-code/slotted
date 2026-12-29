import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  linkedSignal,
  output,
  ViewEncapsulation,
} from '@angular/core';
import type { AfterViewInit } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { injectKbdPlatform, SlShortcut } from '@slotted/angular/kbd';
import {
  SlTooltip,
  SlTooltipContent,
  SlTooltipLayer,
  SlTooltipTrigger,
} from '@slotted/angular/tooltip';
import { observeFabPress } from '@slotted/core/fab';
import type { FabMenuEntry } from '@slotted/core/fab';
import { pressedByTouch } from '@slotted/core/focus';
import { ariaShortcut } from '@slotted/core/keys';

import { SlFab } from './fab';
import { reportFab } from './fab-checks';
import { SlFabIdFactory } from './fab-defaults';
import { FAB_HINT, injectFabHint } from './fab-hint';
import { injectFabStatus } from './fab-status';

/** Which of its faces the icon of a button shows. */
export type FabFace = 'mark' | 'cross' | 'check' | 'wait';

const OPENING_KEYS: Readonly<Record<string, FabMenuEntry>> = {
  ArrowDown: 'first',
  ArrowUp: 'last',
};

/**
 * The action, or what opens the actions when `slFabActions` stands beside it: a
 * button, or a link, on which `routerLink` may stand. Its `slFabLabel` is its
 * name, seen or folded away.
 */
@Component({
  selector: 'button[slFabButton], a[slFabButton]',
  standalone: true,
  exportAs: 'slFabButton',
  imports: [SlInline, SlShortcut, SlTooltipContent, SlTooltipLayer],
  hostDirectives: [SlTooltip, SlTooltipTrigger],
  providers: [FAB_HINT],
  template: `
    @if (status.percent() !== null) {
      <svg aria-hidden="true" data-part="ring" data-part-ring="" focusable="false">
        <rect />
        <rect data-line="live" pathLength="100" />
      </svg>
    }
    <ng-content />
    <ng-template slTooltipLayer>
      <div slTooltipContent>
        <div slInline wrap="nowrap" [gap]="3">
          {{ words() }}
          @if (shortcut(); as keys) {
            <kbd slShortcut size="sm" variant="outline" [keys]="keys"></kbd>
          }
        </div>
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-part': 'button',
    'data-part-button': '',
    '[attr.aria-busy]': 'status.busy() && !status.complete() ? true : null',
    '[attr.aria-controls]': 'fab.actions()?.id() ?? null',
    '[attr.aria-disabled]': "refuses() ? 'true' : null",
    '[attr.aria-expanded]': 'fab.actions() === null ? null : fab.isOpen()',
    '[attr.aria-haspopup]': "fab.actions() === null ? null : 'menu'",
    '[attr.aria-keyshortcuts]': 'ariaKeys()',
    '[attr.data-complete]': "status.complete() ? '' : null",
    '[attr.data-disabled]': "disabled() ? '' : null",
    '[attr.data-loading]': "status.busy() ? '' : null",
    '[attr.id]': 'id()',
    '[attr.type]': 'type',
    '[style.--slotted-fab-progress]': 'status.percent()',
    '(keydown)': 'openByKey($event)',
  },
})
export class SlFabButton implements AfterViewInit {
  /** The press is refused and the button stays reachable. */
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly id = input(inject(SlFabIdFactory).next('button'));
  /** The mark turns into the loader, and the press is refused. */
  readonly loading = input(false, { transform: booleanAttribute });
  /** How much of the work is done, from 0 to 100, drawn on the outline of the button. */
  readonly progress = input<number | null | undefined>(undefined);
  /** Shown in the hint and announced; the application listens for the keys. */
  readonly shortcut = input<string | undefined>(undefined);
  /** `false` leaves the hint to the application. It shows only while the label is not seen. */
  readonly tooltip = input(true, { transform: booleanAttribute });

  /** Once, as `progress` reaches 100. */
  readonly complete = output();

  protected readonly fab = inject(SlFab);
  private readonly native: HTMLElement = inject(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformOf = injectKbdPlatform();

  protected readonly type = this.native.tagName === 'BUTTON' ? 'button' : null;
  protected readonly words = injectFabHint(() => this.tooltip());
  protected readonly status = injectFabStatus({
    loading: this.loading,
    onComplete: () => this.complete.emit(),
    progress: this.progress,
  });

  protected readonly refuses = computed(() => this.disabled() || this.status.busy());
  protected readonly ariaKeys = computed(() => {
    const keys = this.shortcut();

    return keys === undefined ? null : ariaShortcut(keys, this.platformOf());
  });

  /** A progress is drawn on the outline, so the mark stays and says what is being done. */
  readonly shown = computed<FabFace>(() => {
    if (this.status.complete()) return 'check';
    if (this.loading()) return 'wait';

    return this.fab.isOpen() ? 'cross' : 'mark';
  });
  /** Once drawn, a loader and a check stay: what is taken away at once has no way out. */
  private readonly waited = linkedSignal<FabWaits, FabWaits>({
    source: () => ({ loading: this.loading(), progress: this.progress() != null }),
    computation: (now, before) => ({
      loading: now.loading || before?.value.loading === true,
      progress: now.progress || before?.value.progress === true,
    }),
  });
  readonly faces = computed(() => {
    const { loading, progress } = this.waited();
    const faces: FabFace[] = [];
    if (this.fab.actions() !== null) faces.push('cross');
    if (progress) faces.push('check');
    if (loading) faces.push('wait');

    return faces;
  });

  constructor() {
    /* Before every other listener of the button: `RouterLink` reads no refusal, so a refused
       press is one that never reaches it. */
    const refuse = (event: Event) => {
      if (!this.refuses()) return;

      event.preventDefault();
      event.stopImmediatePropagation();
    };
    this.native.addEventListener('click', refuse, true);
    this.destroyRef.onDestroy(() => this.native.removeEventListener('click', refuse, true));

    afterNextRender(() => {
      this.destroyRef.onDestroy(observeFabPress(this.native));
      reportFab(
        !isNamed(this.native),
        'slFabButton needs an slFabLabel, or an aria-label where it has only an icon',
      );
    });
  }

  /** After the view, so a `(click)` the application writes runs before the actions open. */
  ngAfterViewInit() {
    const press = (event: MouseEvent) => this.press(event);
    this.native.addEventListener('click', press);
    this.destroyRef.onDestroy(() => this.native.removeEventListener('click', press));
  }

  protected openByKey(event: Event) {
    const entry = OPENING_KEYS[(event as KeyboardEvent).key];
    if (entry === undefined || event.defaultPrevented || this.fab.actions() === null) return;
    if (this.refuses()) return;

    event.preventDefault();
    this.fab.request(true, 'keyboard', event, entry);
  }

  private press(event: MouseEvent) {
    if (event.defaultPrevented || this.fab.actions() === null || this.heldByMouse(event)) return;

    this.fab.request(!this.fab.isOpen(), reasonOf(event), event, entryOf(event));
  }

  /** The mouse that opened the actions by passing presses what is already open. */
  private heldByMouse(event: MouseEvent) {
    return (
      this.fab.openOnHover() && this.fab.isOpen() && event.detail > 0 && !pressedByTouch(event)
    );
  }
}

interface FabWaits {
  readonly loading: boolean;
  readonly progress: boolean;
}

/** A click the keyboard makes reports no detail; a pointer's reports the count. */
function reasonOf(event: MouseEvent) {
  return event.detail === 0 ? ('keyboard' as const) : ('pointer' as const);
}

function entryOf(event: MouseEvent): FabMenuEntry {
  return pressedByTouch(event) ? 'menu' : 'first';
}

function isNamed(button: HTMLElement): boolean {
  return (
    button.hasAttribute('aria-label') ||
    button.hasAttribute('aria-labelledby') ||
    (button.textContent ?? '').trim() !== ''
  );
}
