import { Component, signal } from '@angular/core';
import {
  SlPromptComposer,
  SlPromptComposerAttach,
  SlPromptComposerFooter,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-prompt-composer-basic',
  imports: [
    SlPromptComposer,
    SlPromptComposerAttach,
    SlPromptComposerFooter,
    SlPromptComposerInput,
    SlPromptComposerSubmit,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="3">
      <form slPromptComposer (valueSubmit)="sent.set('Sent: ' + $event.value)">
        <textarea
          slPromptComposerInput
          aria-label="Message"
          placeholder="Ask about an order"
        ></textarea>
        <div slPromptComposerFooter>
          <button slPromptComposerAttach></button>
          <button slPromptComposerSubmit></button>
        </div>
      </form>

      <p slText role="status" size="sm" tone="muted">{{ sent() }}</p>
    </div>
  `,
})
export class PromptComposerBasicExample {
  protected readonly sent = signal('Nothing sent yet.');
}
