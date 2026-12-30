import { NgTemplateOutlet } from '@angular/common';
import {
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  ElementRef,
  inject,
  input,
  linkedSignal,
  model,
  output,
  signal,
  untracked,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { inlineEditMessages } from '@slotted/core/i18n';
import type { InlineEditMessages, PartialMessages } from '@slotted/core/i18n';
import { createInlineEdit, focusEditor, isEmpty, runSave } from '@slotted/core/inline-edit';
import type { InlineEditCommit } from '@slotted/core/inline-edit';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';

import { SlIconButton } from '@slotted/angular/button';
import { injectMessages } from '@slotted/angular/i18n';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

import { SlInlineEditEditor, SlInlineEditPart, SlInlineEditValue } from './inline-edit-parts';
import type { InlineEditField, InlineEditSize } from './inline-edit-parts';

type Reason = Extract<ChangeReason, 'keyboard' | 'pointer' | 'escape' | 'blur'>;

let nextId = 0;

/**
 * A value read and edited in the same box. At rest it is a button named
 * "Edit <label>" and described by the value; pressed, the consumer's control
 * takes its place with the draft, and save and cancel hang in a tray under
 * its end. Keys, presses outside and focus leaving come from
 * `@slotted/core/inline-edit`, the same wiring the React binding uses.
 */
@Component({
  selector: 'sl-inline-edit',
  standalone: true,
  imports: [NgTemplateOutlet, SlGlyph, SlIcon, SlIconButton, SlInlineEditPart],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../styles/src/inline-edit/inline-edit.css',
  host: {
    'data-ui': 'inline-edit',
    'data-ui-inline-edit': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.data-disabled]': "disabled() ? '' : null",
    '[attr.data-editing]': "open() ? '' : null",
    '[attr.data-invalid]': "error() !== null ? '' : null",
    '[attr.data-loading]': "busy() ? '' : null",
    '[attr.data-multiline]': "multiline() ? '' : null",
    '[attr.data-readonly]': "readOnly() ? '' : null",
    '[attr.data-size]': 'size()',
  },
  template: `
    <ng-template #content>
      <!-- prettier-ignore -->
      <span data-part="value" data-part-value="" [id]="id + '-value'">@if (custom(); as custom) {<ng-container [ngTemplateOutlet]="custom.template" [ngTemplateOutletContext]="{ $implicit: value() }" />} @else {<ng-container>{{ text() }}</ng-container>}</span
      ><span aria-hidden="true" data-part="indicator" data-part-indicator=""
        ><span slIcon><svg slGlyph name="pencil"></svg></span
      ></span>
    </ng-template>

    @if (!open() && readOnly()) {
      <div data-part="preview" data-part-preview="" [attr.data-empty]="empty() ? '' : null">
        <ng-container [ngTemplateOutlet]="content" />
      </div>
    }

    @if (!open() && !readOnly()) {
      <button
        data-part="preview"
        data-part-preview=""
        type="button"
        [attr.aria-describedby]="id + '-value'"
        [attr.aria-label]="t('edit', { label: label() })"
        [attr.data-empty]="empty() ? '' : null"
        [disabled]="disabled()"
        (click)="openEditor($event)"
      >
        <ng-container [ngTemplateOutlet]="content" />
      </button>
    }

    @if (open()) {
      <div #editor data-part="editor" data-part-editor="" [attr.aria-busy]="busy() ? 'true' : null">
        <ng-container
          [ngTemplateOutlet]="editorTemplate()?.template ?? null"
          [ngTemplateOutletContext]="{ $implicit: field() }"
        />
      </div>
      <div data-part="actions" data-part-actions="">
        <button
          slIconButton
          slInlineEditPart="confirm"
          size="sm"
          tone="accent"
          variant="solid"
          [attr.aria-label]="t('confirm')"
          [loading]="busy()"
          (click)="save($event.detail === 0 ? 'keyboard' : 'pointer', $event)"
        >
          <span slIcon><svg slGlyph name="check"></svg></span>
        </button>
        <button
          slIconButton
          slInlineEditPart="cancel"
          size="sm"
          tone="secondary"
          variant="ghost"
          [attr.aria-label]="t('cancel')"
          [disabled]="busy()"
          (click)="close('pointer', $event)"
        >
          <span slIcon><svg slGlyph name="x"></svg></span>
        </button>
      </div>
      @if (error() !== null) {
        <div data-part="error" data-part-error="" role="alert" [id]="id + '-error'">
          {{ error() }}
        </div>
      }
    }
  `,
})
export class SlInlineEdit<T = string> {
  /** What the value is. Names the preview ("Edit <label>") and the editor. */
  readonly label = input.required<string>();
  /** Written once the draft is saved, after `commit` settled without a refusal. */
  readonly value = model<T | undefined>(undefined);
  readonly editing = model(false);
  /**
   * Saves the draft. Return nothing to accept it, a message to refuse it with
   * that reason, or a promise of either; a rejection shows the catalog's
   * failure message. The draft stays in the editor until it is accepted.
   */
  readonly commit = input<InlineEditCommit<T> | undefined>(undefined);
  /** The preview's text while the value is empty. Defaults to the catalog's. */
  readonly placeholder = input<string | undefined>(undefined);
  /** The size step of the control the editor draws. */
  readonly size = input<InlineEditSize>('md');
  /** The preview wraps as a textarea does, instead of ending in an ellipsis. */
  readonly multiline = input(false, { transform: booleanAttribute });
  /** Focus leaving the editor, or a press outside it, saves. */
  readonly commitOnBlur = input(true, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly readOnly = input(false, { transform: booleanAttribute });
  readonly messages = input<PartialMessages<InlineEditMessages> | undefined>(undefined);

  /** One output for one transition, carrying the reason and the event. */
  readonly valueChangeRequest = output<ChangeRequest<T | undefined>>();
  readonly editingChangeRequest = output<ChangeRequest<boolean>>();
  /** What `commit` threw or rejected with, for the application's log. */
  readonly commitError = output<unknown>();

  protected readonly t = injectMessages(inlineEditMessages, this.messages);
  protected readonly id = `sl-inline-edit-${(nextId += 1)}`;
  protected readonly editorTemplate = contentChild(SlInlineEditEditor<T>);
  protected readonly valueTemplate = contentChild(SlInlineEditValue<T>);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly draft = linkedSignal(() => this.value());

  protected readonly open = computed(() => this.editing() && !this.disabled() && !this.readOnly());
  protected readonly empty = computed(() => isEmpty(this.value()));
  /** The consumer's template for the value; the placeholder stays the family's. */
  protected readonly custom = computed(() => (this.empty() ? undefined : this.valueTemplate()));
  protected readonly text = computed(() =>
    this.empty() ? (this.placeholder() ?? this.t('empty')) : String(this.value()),
  );
  protected readonly field = computed<InlineEditField<T>>(() => ({
    value: this.draft() as T,
    /* What is being saved is what the editor shows, so nothing changes it meanwhile. */
    setValue: (next) => {
      if (!this.busy()) this.draft.set(next);
    },
    size: this.size(),
    invalid: this.error() !== null,
    readOnly: this.busy(),
    label: this.label(),
    describedBy: this.error() === null ? null : `${this.id}-error`,
  }));

  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly editor = viewChild<ElementRef<HTMLElement>>('editor');
  private pending: AbortController | null = null;
  private returnFocus = false;

  constructor() {
    afterRenderEffect((onCleanup) => {
      const editor = this.editor()?.nativeElement;
      if (editor === undefined) return;

      const handle = untracked(() => this.wire(editor));
      onCleanup(() => handle.destroy());
    });

    afterRenderEffect(() => {
      if (this.open() || !this.returnFocus) return;

      this.returnFocus = false;
      this.host.querySelector<HTMLElement>('[data-part="preview"]')?.focus();
    });
  }

  protected openEditor(event: MouseEvent) {
    this.draft.set(this.value());
    this.error.set(null);
    this.requestEditing(true, event.detail === 0 ? 'keyboard' : 'pointer', event);
  }

  protected close(reason: Reason, source?: Event) {
    this.pending?.abort();
    this.pending = null;
    this.busy.set(false);
    this.error.set(null);
    this.returnFocus = reason !== 'blur';
    this.requestEditing(false, reason, source);
  }

  protected async save(reason: Reason, source?: Event) {
    if (this.busy()) return;

    const controller = new AbortController();
    const draft = this.draft() as T;
    this.pending = controller;
    this.busy.set(true);
    this.error.set(null);
    const refusal = await runSave(this.commit(), draft, {
      signal: controller.signal,
      failed: this.t('failed'),
      onError: (error) => this.commitError.emit(error),
    });
    if (controller.signal.aborted) return;

    this.pending = null;
    this.busy.set(false);

    if (refusal !== null) {
      this.error.set(refusal);

      return;
    }

    const state = createControllable<T | undefined>({
      initial: this.value(),
      onRequest: (request) => this.valueChangeRequest.emit(request),
    });
    if (state.request(draft, reason, source)) this.value.set(draft);

    this.close(reason, source);
  }

  private requestEditing(next: boolean, reason: Reason, source?: Event) {
    const state = createControllable<boolean>({
      initial: this.editing(),
      onRequest: (request) => this.editingChangeRequest.emit(request),
    });
    if (state.request(next, reason, source)) this.editing.set(next);
  }

  /** The open editor's keys, presses and focus, and focus moved into its first field. */
  private wire(editor: HTMLElement) {
    const handle = createInlineEdit(this.host, {
      busy: () => this.busy(),
      commitOnBlur: () => this.commitOnBlur(),
      onSave: (reason) => void this.save(reason),
      onDrop: (reason) => this.close(reason),
    });
    focusEditor(editor);

    return handle;
  }
}
