import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import {
  SlPromptComposer,
  SlPromptComposerFooter,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';

const draft = [
  'Order 48213 left the Reno warehouse on 3 March.',
  'The carrier scanned it in Sacramento on 4 March.',
  'It missed the delivery window on 5 March.',
  'A replacement ships today at no charge.',
  'Tracking updates arrive by email.',
  'Reply here if the address changed.',
].join('\n');

@Component({
  selector: 'app-prompt-composer-growth',
  imports: [
    SlField,
    SlFieldLabel,
    SlPromptComposer,
    SlPromptComposerFooter,
    SlPromptComposerInput,
    SlPromptComposerSubmit,
  ],
  template: `
    <div slField>
      <label slFieldLabel>Customer update</label>
      <form slPromptComposer>
        <textarea slPromptComposerInput maxRows="4" rows="2" [defaultValue]="draft"></textarea>
        <div slPromptComposerFooter>
          <button slPromptComposerSubmit></button>
        </div>
      </form>
    </div>
  `,
})
export class PromptComposerGrowthExample {
  protected readonly draft = draft;
}
