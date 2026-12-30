import {
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  forwardRef,
  inject,
  input,
  linkedSignal,
  numberAttribute,
  output,
  signal,
  untracked,
  ViewEncapsulation,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import type { ControlValueAccessor } from '@angular/forms';
import { createWheelColumn, LOOP_COPIES, middleRow, optionOf } from '@slotted/core/scroll-wheel';
import type { WheelColumnHandle } from '@slotted/core/scroll-wheel';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';

import { SlScrollWheel } from './scroll-wheel';

/** One option of a column: the value it posts and the words it shows. */
export interface ScrollWheelOption {
  readonly value: string;
  readonly label: string;
  /** Drawn, and skipped by keys and by a scroll that settles on it. */
  readonly disabled?: boolean | undefined;
}

/**
 * One column of a wheel: a spinbutton whose options scroll under the center
 * line. A scroll commits the option it settles on; a key or a press on an
 * option commits at once and scrolls to it. The motion is core's
 * `createWheelColumn`; this component draws the rows.
 */
@Component({
  selector: '[slScrollWheelColumn]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SlScrollWheelColumn), multi: true },
  ],
  template: `
    @for (row of rows(); track row.row) {
      <div
        aria-hidden="true"
        data-part="option"
        data-part-option=""
        [attr.data-centered]="row.row === centered() ? '' : null"
        [attr.data-disabled]="row.disabled ? '' : null"
        (click)="press(row.row, $event)"
        [textContent]="row.label"
      ></div>
    }
    @if (name() !== undefined) {
      <input type="hidden" [attr.name]="name()" [value]="held()" [disabled]="off()" />
    }
  `,
  host: {
    role: 'spinbutton',
    'data-part': 'column',
    'data-part-column': '',
    /* Read from the host and written on the hidden input. */
    '[attr.name]': 'null',
    '[attr.tabindex]': 'off() ? -1 : 0',
    '[attr.aria-disabled]': "off() ? 'true' : null",
    '[attr.aria-valuemax]': 'options().length',
    'aria-valuemin': '1',
    '[attr.aria-valuenow]': 'index() + 1',
    '[attr.aria-valuetext]': 'options()[index()]?.label ?? null',
    '[attr.data-disabled]': "off() ? '' : null",
    '[attr.data-loop]': "loop() ? '' : null",
    '(keydown)': 'handle?.keydown($event)',
    '(blur)': 'onTouched()',
  },
})
export class SlScrollWheelColumn<V extends string = string> implements ControlValueAccessor {
  readonly options = input.required<readonly ScrollWheelOption[]>();
  /** Present means the consumer owns the value. */
  readonly value = input<V | undefined>(undefined);
  /** The first enabled option when absent; read once. */
  readonly defaultValue = input<string | undefined>(undefined);
  /** The column wraps from its last option to its first, as minutes do. */
  readonly loop = input(false, { transform: booleanAttribute });
  /** How many options PageUp and PageDown move. */
  readonly pageStep = input(5, { transform: numberAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Posts the value under this name with the form around the wheel. */
  readonly name = input<string | undefined>(undefined);

  readonly valueChange = output<V>();
  /** Asked before the value moves, with the reason and the event. Can be cancelled. */
  readonly valueChangeRequest = output<ChangeRequest<string>>();

  private readonly wheel = inject(SlScrollWheel);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly own = linkedSignal({
    source: this.value,
    computation: (): string | null => null,
  });
  private readonly formValue = signal<string | null>(null);
  private readonly formDisabled = signal(false);
  private formBound = false;
  private onChangeFn: (value: string) => void = () => undefined;
  private onTouchedFn: () => void = () => undefined;
  protected handle: WheelColumnHandle | null = null;

  protected readonly held = computed(
    () =>
      this.value() ??
      this.formValue() ??
      this.own() ??
      this.defaultValue() ??
      firstEnabled(this.options()),
  );
  protected readonly index = computed(() =>
    Math.max(
      0,
      this.options().findIndex((option) => option.value === this.held()),
    ),
  );
  protected readonly off = computed(
    () => this.disabled() || this.wheel.disabled() || this.formDisabled(),
  );
  /* The row the controller reports; until its first report, the held option's resting row. */
  private readonly reported = signal<number | null>(null);
  protected readonly centered = computed(
    () => this.reported() ?? middleRow(this.index(), this.options().length, this.loop()),
  );
  protected readonly rows = computed(() => {
    const options = this.options();
    const count = options.length;

    return Array.from({ length: this.loop() ? count * LOOP_COPIES : count }, (_, row) => {
      const entry = options[optionOf(row, count)];

      return { disabled: entry?.disabled === true, label: entry?.label ?? '', row };
    });
  });

  constructor() {
    /* After each render the controller takes what the column holds now. It is
       created on the first, in the browser only: a server has nothing to scroll. */
    afterRenderEffect(() => {
      const state = {
        disabled: this.options().map((option) => option.disabled === true),
        index: this.index(),
        inert: this.off(),
        labels: this.options().map((option) => option.label),
        loop: this.loop(),
        pageStep: this.pageStep(),
        perspective: this.wheel.perspective(),
      };
      untracked(() => {
        this.handle ??= createWheelColumn(this.element, {
          onCentered: (row) => this.reported.set(row),
          onChoose: (option, reason, source) => this.choose(option, reason, source),
        });
        this.handle.update(state);
      });
    });

    /* A native reset returns an unbound column to its first value, reason `programmatic`. */
    const form = this.element.closest('form');
    const onReset = (event: Event) => {
      if (this.formBound) return;

      this.request(this.defaultValue() ?? firstEnabled(this.options()), 'programmatic', event);
    };
    form?.addEventListener('reset', onReset);

    inject(DestroyRef).onDestroy(() => {
      form?.removeEventListener('reset', onReset);
      this.handle?.destroy();
    });
  }

  writeValue(value: string | null) {
    this.formValue.set(value);
  }

  registerOnChange(fn: (value: string) => void) {
    this.formBound = true;
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void) {
    this.onTouchedFn = fn;
  }

  setDisabledState(isDisabled: boolean) {
    this.formDisabled.set(isDisabled);
  }

  protected press(row: number, event: Event) {
    this.handle?.press(row, event);
  }

  protected onTouched() {
    this.onTouchedFn();
  }

  private choose(option: number, reason: ChangeReason, source: unknown) {
    const next = this.options()[option];
    if (next !== undefined) this.request(next.value, reason, source);
  }

  private request(next: string, reason: ChangeReason, source: unknown) {
    let cancelled = false;
    const state = createControllable<string>({
      controlled: undefined,
      initial: this.held(),
      equals: Object.is,
      onRequest: (pending) => {
        this.valueChangeRequest.emit(pending);
        cancelled = pending.cancelled;
      },
      onChange: (value) => this.valueChange.emit(value as V),
    });
    state.request(next, reason, source);
    if (cancelled) return;

    this.onChangeFn(next);
    /* A controlled column never moves its own value: it asks, and waits. */
    if (this.value() !== undefined) return;
    if (this.formBound) this.formValue.set(next);
    else this.own.set(next);
  }
}

function firstEnabled(options: readonly ScrollWheelOption[]): string {
  return (options.find((option) => option.disabled !== true) ?? options[0])?.value ?? '';
}
