import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  DestroyRef,
  effect,
  ElementRef,
  forwardRef,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
  ViewContainerRef,
  ViewEncapsulation,
} from '@angular/core';
import type { TemplateRef } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import type { ControlValueAccessor } from '@angular/forms';
import { mentionsMessages } from '@slotted/core/i18n';
import type { MentionsMessages, PartialMessages } from '@slotted/core/i18n';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import { createMentions, FULL_ROW, rowShape } from '@slotted/core/mentions';
import type {
  MentionSource,
  MentionsHandle,
  MentionsState,
  RowShape,
} from '@slotted/core/mentions';
import { isPointerAtRest } from '@slotted/core/pointer-intent';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';

import { SlAvatar } from '@slotted/angular/avatar';
import { SlButton } from '@slotted/angular/button';
import { SlHighlight } from '@slotted/angular/highlight';
import { injectMessages } from '@slotted/angular/i18n';
import { SlSkeleton } from '@slotted/angular/skeleton';

import { SlMentionsItem } from './mentions-item';
import { MentionsLayer } from './mentions-layer';

const CLOSED: MentionsState<never> = {
  open: false,
  status: 'idle',
  trigger: undefined,
  query: '',
  start: -1,
  items: [],
  active: -1,
  anchor: null,
};

/* A name and its description in three lengths each, so the wait does not read as equal bars. */
const PLACEHOLDERS = [
  { name: '46%', description: '30%' },
  { name: '38%', description: '44%' },
  { name: '54%', description: '26%' },
];

/**
 * Names picked at the caret of the textarea it wraps. The textarea stays the
 * consumer's; the family draws the mentions over its text and the list at
 * the caret, and holds the value with each mention as `@[label](id)`.
 */
@Component({
  selector: 'sl-mentions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../styles/src/mentions/mentions.css',
  imports: [NgTemplateOutlet, SlAvatar, SlButton, SlHighlight, SlSkeleton],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SlMentions), multi: true },
  ],
  host: {
    'data-ui': 'mentions',
    'data-ui-mentions': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.data-disabled]': "locked().disabled ? '' : null",
    '[attr.data-loading]': "loading() ? '' : null",
    '[attr.data-open]': "state().open ? '' : null",
    '[attr.data-readonly]': "locked().readOnly ? '' : null",
  },
  template: `
    <ng-content />
    <div #highlight aria-hidden="true" data-part="highlight" data-part-highlight=""></div>
    @if (name() !== undefined) {
      <input type="hidden" [attr.name]="name()" [value]="held()" />
    }

    <ng-template #layer>
      <div data-ui="mentions" data-ui-mentions="" data-part="positioner" data-part-positioner="">
        <div
          role="listbox"
          data-part="content"
          data-part-content=""
          [attr.id]="listId"
          [attr.aria-label]="t('suggestions')"
          [attr.aria-busy]="loading() ? 'true' : null"
          [attr.data-loading]="loading() ? '' : null"
          [attr.data-trigger]="state().trigger"
        >
          @for (item of state().items; track item.id; let index = $index) {
            <div
              role="option"
              data-part="item"
              data-part-item=""
              [attr.id]="listId + '-' + index"
              [attr.aria-selected]="index === state().active"
              [attr.aria-disabled]="item.disabled ? 'true' : null"
              [attr.data-current]="index === state().active ? '' : null"
              [attr.data-disabled]="item.disabled ? '' : null"
              (click)="select(index)"
              (pointerdown)="$event.preventDefault()"
              (pointermove)="setActive(index, $event)"
            >
              @if (itemTemplate(); as custom) {
                <ng-container
                  *ngTemplateOutlet="
                    custom.template;
                    context: {
                      $implicit: item,
                      query: state().query,
                      trigger: state().trigger ?? '',
                    }
                  "
                />
              } @else {
                @if (item.avatar !== undefined) {
                  <span data-part="avatar" data-part-avatar="">
                    <span
                      slAvatar
                      decorative
                      size="sm"
                      [name]="item.label"
                      [src]="item.avatar || undefined"
                    ></span>
                  </span>
                }
                <span data-part="label" data-part-label=""
                  ><span slHighlight [text]="item.label" [query]="state().query"></span
                ></span>
                @if (item.description !== undefined) {
                  <span data-part="description" data-part-description="">{{
                    item.description
                  }}</span>
                }
              }
            </div>
          }

          @if (state().status === 'loading' && state().items.length === 0) {
            @for (lengths of placeholders; track lengths.name) {
              <div aria-hidden="true" data-part="placeholder" data-part-placeholder="">
                @if (shape().avatar) {
                  <span data-part="avatar" data-part-avatar=""
                    ><span slSkeleton shape="circle"></span
                  ></span>
                }
                <span data-part="label" data-part-label=""
                  ><span slSkeleton shape="text" [inlineSize]="lengths.name"></span
                ></span>
                @if (shape().description) {
                  <span data-part="description" data-part-description=""
                    ><span slSkeleton shape="text" [inlineSize]="lengths.description"></span
                  ></span>
                }
              </div>
            }
          }

          @if (state().status === 'error') {
            <div data-error="" data-part="status" data-part-status="">
              <span>{{ t('error') }}</span>
              <button
                slButton
                size="sm"
                type="button"
                variant="ghost"
                (click)="retry()"
                (pointerdown)="$event.preventDefault()"
              >
                {{ t('retry') }}
              </button>
            </div>
          }

          @if (state().status === 'ready' && state().items.length === 0) {
            <div data-part="status" data-part-status="">
              <span>{{ t('empty', { query: state().query }) }}</span>
            </div>
          }
        </div>
      </div>
    </ng-template>
  `,
})
export class SlMentions implements ControlValueAccessor {
  /** One source per trigger character. */
  readonly sources = input.required<readonly MentionSource[]>();
  /** The text with its mentions as `@[label](id)`, owned by the consumer. */
  readonly value = input<string | undefined>(undefined);
  readonly defaultValue = input<string | undefined>(undefined);
  /** Posts the value, mentions included, with the surrounding form. */
  readonly name = input<string | undefined>(undefined);
  readonly messages = input<PartialMessages<MentionsMessages> | undefined>(undefined);

  readonly valueChange = output<string>();
  /** Asked before the value moves, with the reason and the event. Can be cancelled. */
  readonly valueChangeRequest = output<ChangeRequest<string>>();

  protected readonly t = injectMessages(mentionsMessages, this.messages);
  protected readonly itemTemplate = contentChild(SlMentionsItem);
  /* Random rather than counted: each bundle that imports this file would restart a counter. */
  protected readonly listId = `sl-mentions-${Math.random().toString(36).slice(2, 8)}`;
  protected readonly placeholders = PLACEHOLDERS;
  protected readonly state = signal<MentionsState>(CLOSED);
  protected readonly locked = signal({ disabled: false, readOnly: false });
  protected readonly loading = computed(() => this.state().status === 'loading');
  protected readonly held = signal('');
  protected readonly shape = computed<RowShape>(
    () => this.shapes.get(this.state().trigger ?? '') ?? FULL_ROW,
  );

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly highlight = viewChild.required<ElementRef<HTMLDivElement>>('highlight');
  private readonly layerTemplate = viewChild.required<TemplateRef<unknown>>('layer');
  private readonly layer = new MentionsLayer(inject(ViewContainerRef), () => this.layerTemplate());
  private readonly shapes = new Map<string, RowShape>();
  private controller: MentionsHandle | null = null;
  private textarea: HTMLTextAreaElement | null = null;
  private locks: MutationObserver | null = null;
  private onChangeFn: (value: string) => void = () => undefined;
  private onTouchedFn: () => void = () => undefined;

  constructor() {
    afterNextRender(() => this.attach());

    effect(() => {
      const sources = this.sources();
      untracked(() => this.controller?.setSources(sources));
    });

    let bound = false;
    effect(() => {
      const value = this.value();
      bound ||= value !== undefined;
      if (!bound) return;

      /* A value the application takes back leaves the text empty. */
      untracked(() => {
        this.held.set(value ?? '');
        this.controller?.setValue(value ?? '');
      });
    });

    afterRenderEffect(() => {
      const state = this.state();
      untracked(() => this.place(state));
    });

    inject(DestroyRef).onDestroy(() => {
      this.layer.hide();
      this.locks?.disconnect();
      this.controller?.destroy();
    });
  }

  writeValue(value: string | null | undefined) {
    this.held.set(value ?? '');
    this.controller?.setValue(value ?? '');
  }

  registerOnChange(fn: (value: string) => void) {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void) {
    this.onTouchedFn = fn;
  }

  setDisabledState(disabled: boolean) {
    if (this.textarea !== null) this.textarea.disabled = disabled;
  }

  protected select(index: number) {
    this.controller?.select(index);
  }

  protected setActive(index: number, event: Event) {
    if (!isPointerAtRest(event)) this.controller?.setActive(index);
  }

  protected retry() {
    this.controller?.retry();
  }

  /** Attaches the core controller to the textarea the consumer projected. */
  private attach() {
    const textarea = this.host.nativeElement.querySelector('textarea');
    if (textarea === null) return;

    this.textarea = textarea;
    this.held.set(this.value() ?? this.defaultValue() ?? '');
    this.controller = createMentions(textarea, {
      sources: this.sources(),
      value: this.held(),
      listId: this.listId,
      highlight: this.highlight().nativeElement,
      onStateChange: (next) => this.changeState(next),
      onValueChange: (next, reason) => this.requestValue(next, reason, textarea),
    });
    textarea.addEventListener('blur', () => this.onTouchedFn());
    this.watchLocks(textarea);
  }

  private changeState(next: MentionsState) {
    const before = this.state();
    if (next.status === 'ready' && next.trigger !== undefined && next.items.length > 0) {
      this.shapes.set(next.trigger, rowShape(next.items));
    }
    this.state.set(next);
    this.announce(before, next);
  }

  /** The result count, or the failure, once per answer, politely. */
  private announce(before: MentionsState, next: MentionsState) {
    if (!next.open || next.status === 'idle' || next.status === 'loading') return;
    if (before.status === next.status && before.items === next.items) return;

    const message =
      next.status === 'error' ? this.t('error') : this.t('results', { count: next.items.length });
    getLiveAnnouncer(this.textarea?.ownerDocument).announce(message);
  }

  private place(state: MentionsState) {
    if (!state.open || this.textarea === null) {
      this.layer.hide();
      return;
    }

    this.layer.show(this.textarea, state.start);
    this.layer.reveal(`${this.listId}-${String(state.active)}`);
  }

  /** The root mirrors the textarea's disabled and read-only states, which the consumer sets on it. */
  private watchLocks(textarea: HTMLTextAreaElement) {
    const read = () =>
      this.locked.set({ disabled: textarea.disabled, readOnly: textarea.readOnly });
    read();
    this.locks = new MutationObserver(read);
    this.locks.observe(textarea, { attributes: true, attributeFilter: ['disabled', 'readonly'] });
  }

  private requestValue(next: string, reason: ChangeReason, source: unknown) {
    const controllable = createControllable<string>({
      controlled: this.value(),
      initial: this.held(),
      onRequest: (request) => this.valueChangeRequest.emit(request),
      onChange: (value) => {
        this.valueChange.emit(value);
        this.onChangeFn(value);
      },
    });
    if (controllable.request(next, reason, source)) this.held.set(next);
  }
}
