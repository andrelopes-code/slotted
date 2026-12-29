import { Injectable, inject, signal } from '@angular/core';
import { formChanges } from '@slotted/core/form';
import type { FormChange, LeaveAttempt } from '@slotted/core/form';

/** How a save asked for by the leave dialog ended. */
export type FormSaveOutcome = 'saved' | 'invalid' | 'failed';

type Pending = Pick<LeaveAttempt, 'proceed' | 'stay'>;

interface FormLeaveOptions {
  form: HTMLFormElement;
  /** Whether leaving now would lose something: guarded, edited, not saving, not just released. */
  blocks: () => boolean;
  /** Submits the form and reports how it ended. */
  save: () => Promise<FormSaveOutcome>;
}

/**
 * The leave state of one guarded form: the held navigation, the changes it
 * would lose, and the three answers of its dialog.
 */
export class FormLeave {
  readonly open = signal(false);
  readonly changes = signal<readonly FormChange[]>([]);
  readonly saving = signal(false);
  readonly failed = signal(false);

  private pending: Pending | null = null;

  constructor(private readonly options: FormLeaveOptions) {}

  blocks() {
    return this.options.blocks();
  }

  hold(next: Pending) {
    this.pending = next;
    this.changes.set(formChanges(this.options.form));
    this.failed.set(false);
    this.open.set(true);
  }

  /** Opens the dialog and settles with whether the reader chose to leave. */
  ask(): Promise<boolean> {
    return new Promise((resolve) => {
      this.hold({ proceed: () => resolve(true), stay: () => resolve(false) });
    });
  }

  stay() {
    this.answer('stay');
  }

  discard() {
    this.answer('proceed');
  }

  async save() {
    if (this.saving()) return;

    this.saving.set(true);
    this.failed.set(false);

    const outcome = await this.options.save();

    if (outcome === 'saved') this.answer('proceed');
    else if (outcome === 'invalid') this.answer('stay');
    else {
      this.saving.set(false);
      this.failed.set(true);
    }
  }

  private answer(way: 'proceed' | 'stay') {
    const current = this.pending;

    this.pending = null;
    this.open.set(false);
    this.saving.set(false);

    if (way === 'proceed') current?.proceed();
    else current?.stay();
  }
}

/** Every guarded form on the page, for the router guard to ask. */
@Injectable({ providedIn: 'root' })
export class SlFormLeaves {
  private readonly leaves = new Set<FormLeave>();

  add(leave: FormLeave) {
    this.leaves.add(leave);

    return () => this.leaves.delete(leave);
  }

  /** True when nothing would be lost; otherwise the answer of the first edited form's dialog. */
  confirm(): boolean | Promise<boolean> {
    for (const leave of this.leaves) {
      if (leave.blocks()) return leave.ask();
    }

    return true;
  }
}

/**
 * A route's `canDeactivate` guard: a navigation away from a route whose
 * guarded form holds unsaved changes waits for the form's leave dialog. Its
 * type names no router, so an application without one still compiles.
 */
export const canLeaveForm = (): boolean | Promise<boolean> => inject(SlFormLeaves).confirm();
