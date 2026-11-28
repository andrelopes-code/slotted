import { Component } from '@angular/core';
import { SlField, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import {
  SlPromptComposer,
  SlPromptComposerFooter,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-prompt-composer-states',
  imports: [
    SlField,
    SlFieldError,
    SlFieldLabel,
    SlPromptComposer,
    SlPromptComposerFooter,
    SlPromptComposerInput,
    SlPromptComposerSubmit,
    SlStack,
  ],
  template: `
    <div slStack [gap]="5">
      <div slField invalid required>
        <label slFieldLabel>Customer message</label>
        <form slPromptComposer>
          <textarea slPromptComposerInput defaultValue="Where is my refund?"></textarea>
          <div slPromptComposerFooter>
            <button slPromptComposerSubmit></button>
          </div>
        </form>
        <span slFieldError>Add the order number before sending.</span>
      </div>

      <div slField>
        <label slFieldLabel>Archived thread</label>
        <form slPromptComposer>
          <textarea
            slPromptComposerInput
            defaultValue="Order 48213 was refunded on 4 March."
            readOnly
          ></textarea>
          <div slPromptComposerFooter>
            <button slPromptComposerSubmit></button>
          </div>
        </form>
      </div>

      <div slField>
        <label slFieldLabel>Closed thread</label>
        <form slPromptComposer>
          <textarea slPromptComposerInput disabled></textarea>
          <div slPromptComposerFooter>
            <button slPromptComposerSubmit></button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class PromptComposerStatesExample {}
