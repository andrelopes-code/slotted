import { Component, DestroyRef, inject, signal } from '@angular/core';
import {
  SlPromptComposer,
  SlPromptComposerFooter,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';
import type { PromptComposerStatus } from '@slotted/angular/prompt-composer';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-prompt-composer-chat',
  imports: [
    SlPromptComposer,
    SlPromptComposerFooter,
    SlPromptComposerInput,
    SlPromptComposerSubmit,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="3">
      <form
        slPromptComposer
        [status]="status()"
        (valueSubmit)="submit($event.value)"
        (stop)="stop()"
      >
        <textarea
          slPromptComposerInput
          aria-label="Question"
          placeholder="Ask about stock levels"
        ></textarea>
        <div slPromptComposerFooter>
          <button slPromptComposerSubmit></button>
        </div>
      </form>

      <p slText role="status" size="sm" tone="muted">{{ note() }}</p>
    </div>
  `,
})
export class PromptComposerChatExample {
  protected readonly status = signal<PromptComposerStatus>('ready');
  protected readonly note = signal('Ask a question to start.');

  private timers: number[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clearTimers());
  }

  protected submit(question: string) {
    this.status.set('submitted');
    this.note.set(`Waiting for the answer to "${question}".`);
    this.timers = [
      window.setTimeout(() => this.status.set('streaming'), 1200),
      window.setTimeout(() => {
        this.status.set('ready');
        this.note.set(`Answered "${question}".`);
      }, 4200),
    ];
  }

  protected stop() {
    this.clearTimers();
    this.status.set('ready');
    this.note.set('Stopped before the answer ended.');
  }

  private clearTimers() {
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers = [];
  }
}
