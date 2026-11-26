import { Component, signal } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTagsInput } from '@slotted/angular/tags-input';
import { SlText } from '@slotted/angular/typography';

const REASONS: Record<string, string> = {
  duplicate: 'is already on the list',
  invalid: 'is not an address',
  limit: 'does not fit: the list holds three',
};

@Component({
  selector: 'app-tags-input-refusals',
  imports: [SlStack, SlTagsInput, SlText],
  template: `
    <div slStack [gap]="3">
      <sl-tags-input
        aria-label="Reviewers"
        invalidValues="refuse"
        placeholder="Add a reviewer"
        type="email"
        [defaultValue]="held"
        [max]="3"
        (valueRefuse)="onRefuse($event)"
      />
      <p slText size="sm" tone="muted">{{ report() }}</p>
    </div>
  `,
})
export class TagsInputRefusals {
  protected readonly held = ['ana.pereira@northwind.example'];

  protected readonly report = signal('Nothing refused yet.');

  protected onRefuse(event: { values: readonly string[]; cause: string }): void {
    this.report.set(`${event.values.join(', ')} ${REASONS[event.cause]}.`);
  }
}
