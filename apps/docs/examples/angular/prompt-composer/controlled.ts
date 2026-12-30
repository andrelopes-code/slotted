import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import {
  SlPromptComposer,
  SlPromptComposerFooter,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const template = 'Order 48213 is delayed. Please confirm the new delivery date.';

@Component({
  selector: 'app-prompt-composer-controlled',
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
    <div slStack [gap]="3">
      <form slPromptComposer>
        <textarea
          slPromptComposerInput
          aria-label="Message"
          placeholder="Write to the customer"
          [value]="value()"
          (valueChangeRequest)="value.set($event.value); reason.set($event.reason)"
        ></textarea>
        <div slPromptComposerFooter>
          <button slPromptComposerSubmit></button>
        </div>
      </form>

      <div slInline [gap]="3">
        <button slButton size="sm" variant="outline" (click)="value.set(template)">
          Insert template
        </button>
        <p slText role="status" size="sm" tone="muted">
          {{ value().length }} characters. Last change: {{ reason() }}.
        </p>
      </div>
    </div>
  `,
})
export class PromptComposerControlledExample {
  protected readonly value = signal('');
  protected readonly reason = signal('none');
  protected readonly template = template;
}
