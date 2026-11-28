import { Component, signal } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import {
  SlPromptComposer,
  SlPromptComposerAction,
  SlPromptComposerFooter,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-prompt-composer-keyboard',
  imports: [
    SlField,
    SlFieldDescription,
    SlFieldLabel,
    SlPromptComposer,
    SlPromptComposerAction,
    SlPromptComposerFooter,
    SlPromptComposerInput,
    SlPromptComposerSubmit,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Support reply</label>
        <form slPromptComposer (valueSubmit)="log.set('Reply sent by ' + $event.reason + '.')">
          <textarea slPromptComposerInput placeholder="Reply to the customer"></textarea>
          <div slPromptComposerFooter>
            <button slPromptComposerSubmit></button>
          </div>
        </form>
        <span slFieldDescription>Enter sends. Shift+Enter breaks a line.</span>
      </div>

      <div slField>
        <label slFieldLabel>Internal note</label>
        <form
          slPromptComposer
          submitOn="mod-enter"
          variant="outline"
          (valueSubmit)="log.set('Note posted by ' + $event.reason + '.')"
        >
          <textarea slPromptComposerInput rows="3"></textarea>
          <div slPromptComposerFooter>
            <button slPromptComposerAction>Cancel</button>
            <button slPromptComposerSubmit></button>
          </div>
        </form>
        <span slFieldDescription>Enter breaks a line. Ctrl+Enter or Cmd+Enter posts.</span>
      </div>

      <p slText role="status" size="sm" tone="muted">{{ log() }}</p>
    </div>
  `,
})
export class PromptComposerKeyboardExample {
  protected readonly log = signal('Nothing sent yet.');
}
