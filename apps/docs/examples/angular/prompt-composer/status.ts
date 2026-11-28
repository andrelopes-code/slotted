import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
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
  selector: 'app-prompt-composer-status',
  imports: [
    SlButton,
    SlInline,
    SlPromptComposer,
    SlPromptComposerFooter,
    SlPromptComposerInput,
    SlPromptComposerSubmit,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <form slPromptComposer [status]="status()">
        <textarea
          slPromptComposerInput
          aria-label="Message"
          defaultValue="Where is order 48213?"
        ></textarea>
        <div slPromptComposerFooter>
          <button slPromptComposerSubmit></button>
        </div>
      </form>

      <div slInline [gap]="2">
        @for (next of statuses; track next) {
          <button slButton size="sm" variant="outline" (click)="status.set(next)">
            {{ next }}
          </button>
        }
      </div>

      <p slText role="status" size="sm" tone="muted">Status: {{ status() }}</p>
    </div>
  `,
})
export class PromptComposerStatusExample {
  protected readonly status = signal<PromptComposerStatus>('ready');
  protected readonly statuses = ['ready', 'submitted', 'streaming', 'error'] as const;
}
