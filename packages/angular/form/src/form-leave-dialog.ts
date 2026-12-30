import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { SlButton } from '@slotted/angular/button';
import {
  SlAlertDialog,
  SlAlertDialogAction,
  SlAlertDialogCancel,
  SlDialogBody,
  SlDialogDescription,
  SlDialogFooter,
  SlDialogHeader,
  SlDialogTitle,
} from '@slotted/angular/dialog';
import type { DialogChangeRequest } from '@slotted/angular/dialog';
import { injectWritten, SlWrittenAttributes } from '@slotted/angular/host';
import { leaveChangeText } from '@slotted/core/form';
import type { FormChange } from '@slotted/core/form';
import type { FamilyTranslator, FormMessages } from '@slotted/core/i18n';

import type { FormLeave } from './form-leave';

/** The rows a dialog shows before it sums up the rest. */
const SHOWN = 4;

/** One unsaved change: the field on the start side, what it was and what it is on the end side. */
@Component({
  selector: 'li[slFormLeaveChange]',
  standalone: true,
  template: `<span aria-hidden="true" data-leave-label="" [title]="change().label">{{
      change().label
    }}</span>
    <span aria-hidden="true" data-leave-values="">
      @if (text().before !== null) {
        <del [attr.data-empty]="change().before === '' ? '' : null" [title]="text().before">{{
          text().before
        }}</del>
        <span data-leave-arrow="">→</span>
      }
      <ins [attr.data-empty]="change().after === '' ? '' : null" [title]="text().after">{{
        text().after
      }}</ins>
    </span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [SlWrittenAttributes],
  host: {
    'data-part': 'leave-change',
    'data-part-leave-change': '',
    '[attr.aria-label]': 'writtenLabel() ?? text().sentence',
  },
})
export class SlFormLeaveChange {
  protected readonly writtenLabel = injectWritten('aria-label');
  /** The field that changed, with its value before and after. */
  readonly change = input.required<FormChange>();
  /** The form's words, in the language in force. */
  readonly t = input.required<FamilyTranslator<FormMessages>>();

  protected readonly text = computed(() => leaveChangeText(this.change(), this.t()));
}

/**
 * Asks before leaving unsaved changes: what would be lost, field by field,
 * and three exits. "Keep editing" holds the focus and answers Escape.
 */
@Component({
  selector: 'sl-form-leave-dialog',
  standalone: true,
  imports: [
    SlAlertDialog,
    SlAlertDialogAction,
    SlAlertDialogCancel,
    SlButton,
    SlDialogBody,
    SlDialogDescription,
    SlDialogFooter,
    SlDialogHeader,
    SlDialogTitle,
    SlFormLeaveChange,
  ],
  template: `<sl-alert-dialog [open]="leave().open()" (openChangeRequest)="answer($event)">
    <div slDialogHeader>
      <h2 slDialogTitle>{{ t()('leave.title') }}</h2>
      <p slDialogDescription>{{ description() }}</p>
    </div>
    <div slDialogBody>
      <ul
        data-part="leave-changes"
        data-part-leave-changes=""
        [attr.aria-label]="t()('leave.changes')"
      >
        @for (change of shown(); track change.key) {
          <li slFormLeaveChange [change]="change" [t]="t()"></li>
        }
        @if (rest() > 0) {
          <li data-more="" data-part="leave-change" data-part-leave-change="">{{ more() }}</li>
        }
      </ul>
      <p data-part="leave-error" data-part-leave-error="" role="alert">{{ error() }}</p>
    </div>
    <div slDialogFooter>
      <button
        slButton
        slAlertDialogAction
        tone="danger"
        value="discard"
        variant="ghost"
        [disabled]="leave().saving()"
      >
        {{ t()('leave.discard') }}
      </button>
      <button slButton slAlertDialogCancel tone="secondary" variant="outline">
        {{ t()('leave.stay') }}
      </button>
      <button slButton slAlertDialogAction value="save" [loading]="leave().saving()">
        {{ t()('leave.save') }}
      </button>
    </div>
  </sl-alert-dialog>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.display]': '"contents"' },
})
export class SlFormLeaveDialog {
  /** The navigation being held, with what would be lost and the ways to answer. */
  readonly leave = input.required<FormLeave>();
  /** The form's words, in the language in force. */
  readonly t = input.required<FamilyTranslator<FormMessages>>();

  protected readonly shown = computed(() => this.leave().changes().slice(0, SHOWN));
  protected readonly rest = computed(() => this.leave().changes().length - this.shown().length);
  protected readonly description = computed(() =>
    this.t()('leave.description', { count: this.leave().changes().length }),
  );
  protected readonly more = computed(() => this.t()('leave.more', { count: this.rest() }));
  protected readonly error = computed(() =>
    this.leave().failed() ? this.t()('leave.saveFailed') : '',
  );

  protected answer(request: DialogChangeRequest) {
    if (request.value) return;

    request.cancel();

    if (request.result === 'save') void this.leave().save();
    else if (request.result === 'discard') this.leave().discard();
    else this.leave().stay();
  }
}
