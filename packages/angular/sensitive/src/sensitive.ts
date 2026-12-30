import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  linkedSignal,
  output,
  untracked,
  ViewEncapsulation,
} from '@angular/core';

import { injectMessages } from '@slotted/angular/i18n';
import { sensitiveMessages } from '@slotted/core/i18n';
import type { PartialMessages, SensitiveMessages } from '@slotted/core/i18n';
import { mosaicOffset } from '@slotted/core/sensitive';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';
import { wakeAt } from '@slotted/core/ticker';

import { injectSensitiveDefaults } from './sensitive-defaults';
import type { SensitiveReveal } from './sensitive-defaults';
import { injectSensitivePrivacy } from './sensitive-privacy';

const HOLD_KEYS = new Set([' ', 'Enter']);

/**
 * A value covered by a mosaic until the reader reveals it. The projected
 * value keeps its box while hidden, so nothing around it moves, and is
 * neither painted, selected nor read. The mosaic over it is the control: a
 * toggle button named for the value, pressed while it is shown. Under
 * `none` it is only the mosaic, hidden from assistive technology.
 */
@Component({
  selector: 'span[slSensitive]',
  standalone: true,
  exportAs: 'slSensitive',
  template: `<span
      data-part="value"
      data-part-value=""
      [attr.aria-hidden]="revealed() ? null : 'true'"
      ><ng-content></ng-content
    ></span>
    @if (resolvedReveal() === 'none') {
      <span aria-hidden="true" data-part="mask" data-part-mask=""></span>
    } @else {
      <button
        type="button"
        data-part="mask"
        data-part-mask=""
        [attr.aria-label]="t('reveal', { label: label() })"
        [attr.aria-pressed]="revealed()"
        (click)="onClick($event)"
        (pointerdown)="onPointerDown($event)"
        (lostpointercapture)="onRelease('pointer')"
        (keydown)="onKeyDown($event)"
        (keyup)="onKeyUp($event)"
        (blur)="onRelease('keyboard')"
      ></button>
    }`,
  styleUrl: '../../../styles/src/sensitive/sensitive.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-ui': 'sensitive',
    'data-ui-sensitive': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.data-reveal]': 'resolvedReveal()',
    '[attr.data-revealed]': 'revealed() ? "" : null',
    '[style.--slotted-sensitive-offset]': 'offset()',
  },
})
export class SlSensitive {
  /** What the value is, for the mask's name: "Show balance". */
  readonly label = input.required<string>();
  /** Whether the value is shown. Passing it makes the state controlled. */
  readonly revealedValue = input<boolean | undefined>(undefined, { alias: 'revealed' });
  readonly defaultRevealed = input<boolean | undefined>(undefined);
  readonly reveal = input<SensitiveReveal | undefined>(undefined);
  /** Milliseconds after which a revealed value hides again; `null` never. */
  readonly hideAfter = input<number | null | undefined>(undefined);
  readonly messages = input<PartialMessages<SensitiveMessages> | undefined>(undefined);

  readonly revealedChange = output<boolean>();
  /** Asked before it shows or hides: `pointer`, `keyboard` or `timeout`. */
  readonly revealedChangeRequest = output<ChangeRequest<boolean>>();

  private readonly defaults = injectSensitiveDefaults();
  private readonly privacy = injectSensitivePrivacy();
  private readonly own = linkedSignal({
    source: this.revealedValue,
    computation: (): boolean => false,
  });

  protected readonly t = injectMessages(sensitiveMessages, this.messages);

  readonly revealed = computed(() => this.revealedValue() ?? this.own());
  readonly resolvedReveal = computed(() => this.reveal() ?? this.defaults.reveal);
  protected readonly offset = computed(() => String(mosaicOffset(this.label())));
  private readonly resolvedHideAfter = computed(() => {
    const own = this.hideAfter();

    return own === undefined ? this.defaults.hideAfter : own;
  });

  constructor() {
    /* A change of the privacy mode resets the value to it; the first run only records the mode. */
    let mode: boolean | undefined;

    effect(() => {
      const hidden = this.privacy.hidden();

      if (mode !== undefined && mode !== hidden) this.own.set(!hidden);
      mode = hidden;
    });

    effect((onCleanup) => {
      const after = this.resolvedHideAfter();

      if (!this.revealed() || after === null) return;

      onCleanup(wakeAt(Date.now() + after, () => untracked(() => this.request(false, 'timeout'))));
    });
  }

  /** Read here, after the inputs are bound: in the constructor `defaultRevealed` is always unset. */
  ngOnInit() {
    this.own.set(this.defaultRevealed() ?? !this.privacy.hidden());
  }

  protected onClick(event: MouseEvent) {
    if (this.resolvedReveal() !== 'toggle') return;

    this.request(!this.revealed(), event.detail === 0 ? 'keyboard' : 'pointer', event);
  }

  /* The pointer is captured, so the press holds while the pointer drifts off the value. */
  protected onPointerDown(event: PointerEvent) {
    if (this.resolvedReveal() !== 'hold') return;

    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.request(true, 'pointer', event);
  }

  protected onKeyDown(event: KeyboardEvent) {
    if (this.resolvedReveal() !== 'hold' || !HOLD_KEYS.has(event.key) || event.repeat) return;

    event.preventDefault();
    this.request(true, 'keyboard', event);
  }

  protected onKeyUp(event: KeyboardEvent) {
    if (this.resolvedReveal() === 'hold' && HOLD_KEYS.has(event.key)) {
      this.request(false, 'keyboard', event);
    }
  }

  protected onRelease(reason: ChangeReason) {
    if (this.resolvedReveal() === 'hold' && this.revealed()) this.request(false, reason);
  }

  private request(next: boolean, reason: ChangeReason, source?: unknown) {
    const state = createControllable<boolean>({
      controlled: this.revealedValue(),
      initial: this.revealed(),
      onRequest: (change) => this.revealedChangeRequest.emit(change),
      onChange: (value) => this.revealedChange.emit(value),
    });

    if (state.request(next, reason, source)) this.own.set(next);
  }
}
