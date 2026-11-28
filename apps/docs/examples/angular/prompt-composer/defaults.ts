import { Component } from '@angular/core';
import {
  providePromptComposerDefaults,
  SlPromptComposer,
  SlPromptComposerFooter,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-prompt-composer-defaults',
  imports: [
    SlPromptComposer,
    SlPromptComposerFooter,
    SlPromptComposerInput,
    SlPromptComposerSubmit,
    SlStack,
    SlText,
  ],
  providers: [
    providePromptComposerDefaults({ size: 'sm', submitOn: 'mod-enter', variant: 'subtle' }),
  ],
  template: `
    <div slStack [gap]="5">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Inherits the defaults</p>
        <form slPromptComposer>
          <textarea slPromptComposerInput aria-label="Message, inherited"></textarea>
          <div slPromptComposerFooter>
            <button slPromptComposerSubmit></button>
          </div>
        </form>
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">States its own variant and size</p>
        <form slPromptComposer size="md" variant="outline">
          <textarea slPromptComposerInput aria-label="Message, own"></textarea>
          <div slPromptComposerFooter>
            <button slPromptComposerSubmit></button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class PromptComposerDefaultsExample {}
