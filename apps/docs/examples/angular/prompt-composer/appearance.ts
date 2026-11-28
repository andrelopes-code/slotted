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
  selector: 'app-prompt-composer-appearance',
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
      @for (look of looks; track look.size) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">{{ look.size }}, {{ look.variant }}</p>
          <form slPromptComposer [size]="look.size" [variant]="look.variant">
            <textarea
              slPromptComposerInput
              defaultValue="Where is order 48213?"
              [attr.aria-label]="'Message, ' + look.size"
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
export class PromptComposerAppearanceExample {
  protected readonly looks = [
    { size: 'sm', variant: 'raised' },
    { size: 'md', variant: 'outline' },
    { size: 'lg', variant: 'subtle' },
  ] as const;
}
