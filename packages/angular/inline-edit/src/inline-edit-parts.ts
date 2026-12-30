import { AfterViewInit, Directive, ElementRef, inject, input, TemplateRef } from '@angular/core';
import { writeSelectorKey } from '@slotted/core/selector-key';

import type { SlInlineEdit } from './inline-edit';

export type InlineEditSize = 'sm' | 'md' | 'lg';

/**
 * What the editor receives: the draft, the call that changes it, the size of
 * the box, whether a save was refused, and the name and description of the
 * field. Bind them on any control that takes `value` and emits `valueChange`.
 */
export interface InlineEditField<T = string> {
  readonly value: T;
  readonly setValue: (value: T) => void;
  readonly size: InlineEditSize;
  readonly invalid: boolean;
  /** While a save runs. */
  readonly readOnly: boolean;
  readonly label: string;
  readonly describedBy: string | null;
}

export interface InlineEditEditorContext<T = string> {
  readonly $implicit: InlineEditField<T>;
}

export interface InlineEditValueContext<T = string> {
  readonly $implicit: T;
}

/**
 * The editor, drawn while editing: `<ng-template slInlineEditEditor let-field>`.
 * A value other than text names its inline edit in `slInlineEditEditorOf`, so
 * `let-field` carries that value's type.
 */
@Directive({ selector: 'ng-template[slInlineEditEditor]', standalone: true })
export class SlInlineEditEditor<T = string> {
  /** The inline edit the template belongs to, read for the type of `let-field` alone. */
  readonly of = input<SlInlineEdit<T> | undefined>(undefined, { alias: 'slInlineEditEditorOf' });
  readonly template = inject<TemplateRef<InlineEditEditorContext<T>>>(TemplateRef);

  static ngTemplateContextGuard<T>(
    _directive: SlInlineEditEditor<T>,
    context: unknown,
  ): context is InlineEditEditorContext<T> {
    return context !== null;
  }
}

/** The preview's content for a value: `<ng-template slInlineEditValue let-value>`. */
@Directive({ selector: 'ng-template[slInlineEditValue]', standalone: true })
export class SlInlineEditValue<T = string> {
  /** The inline edit the template belongs to, read for the type of `let-value` alone. */
  readonly of = input<SlInlineEdit<T> | undefined>(undefined, { alias: 'slInlineEditValueOf' });
  readonly template = inject<TemplateRef<InlineEditValueContext<T>>>(TemplateRef);

  static ngTemplateContextGuard<T>(
    _directive: SlInlineEditValue<T>,
    context: unknown,
  ): context is InlineEditValueContext<T> {
    return context !== null;
  }
}

/**
 * Writes this family's part name on a button. `slIconButton` writes
 * `data-part="root"` as a static host attribute, which erases the part the
 * template wrote, so it is written back after the view.
 */
@Directive({ selector: '[slInlineEditPart]', standalone: true })
export class SlInlineEditPart implements AfterViewInit {
  readonly part = input.required<string>({ alias: 'slInlineEditPart' });
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  ngAfterViewInit() {
    writeSelectorKey(this.host.nativeElement, 'part', this.part());
  }
}
