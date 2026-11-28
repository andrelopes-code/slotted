import { Component } from '@angular/core';
import {
  SlPromptComposer,
  SlPromptComposerFooter,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-prompt-composer-emphasis',
  imports: [
    SlPromptComposer,
    SlPromptComposerFooter,
    SlPromptComposerInput,
    SlPromptComposerSubmit,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="5">
      @for (emphasis of emphases; track emphasis) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">{{ emphasis }}</p>
          <form slPromptComposer [emphasis]="emphasis">
            <textarea
              slPromptComposerInput
              placeholder="Ask the assistant"
              [attr.aria-label]="'Message, ' + emphasis"
            ></textarea>
            <div slPromptComposerFooter>
              <button slPromptComposerSubmit></button>
            </div>
          </form>
        </div>
      }
    </div>
  `,
})
export class PromptComposerEmphasisExample {
  protected readonly emphases = ['none', 'ring'] as const;
}
