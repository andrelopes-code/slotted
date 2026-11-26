import { Component } from '@angular/core';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlInline } from '@slotted/angular/inline';
import {
  SlListbox,
  SlListboxIndicator,
  SlListboxLabel,
  SlListboxOption,
} from '@slotted/angular/listbox';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-listbox-appearance',
  imports: [
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlHeading,
    SlInline,
    SlListbox,
    SlListboxIndicator,
    SlListboxLabel,
    SlListboxOption,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="5">
      <div slInline [gap]="4" align="start">
        <div slStack [gap]="2">
          <span slText size="sm" tone="muted">sm</span>
          <div slListbox aria-label="Priority, small" size="sm" defaultValue="Standard">
            @for (priority of priorities; track priority) {
              <div slListboxOption [value]="priority">
                <span slListboxIndicator></span>
                <span slListboxLabel>{{ priority }}</span>
              </div>
            }
          </div>
        </div>
        <div slStack [gap]="2">
          <span slText size="sm" tone="muted">md</span>
          <div slListbox aria-label="Priority, medium" size="md" defaultValue="Standard">
            @for (priority of priorities; track priority) {
              <div slListboxOption [value]="priority">
                <span slListboxIndicator></span>
                <span slListboxLabel>{{ priority }}</span>
              </div>
            }
          </div>
        </div>
        <div slStack [gap]="2">
          <span slText size="sm" tone="muted">lg</span>
          <div slListbox aria-label="Priority, large" size="lg" defaultValue="Standard">
            @for (priority of priorities; track priority) {
              <div slListboxOption [value]="priority">
                <span slListboxIndicator></span>
                <span slListboxLabel>{{ priority }}</span>
              </div>
            }
          </div>
        </div>
      </div>
      <div slCard>
        <div slCardHeader>
          <h2 slHeading size="md">Dispatch priority</h2>
        </div>
        <div slCardBody>
          <div slListbox aria-label="Priority, plain" variant="plain" defaultValue="Expedited">
            @for (priority of priorities; track priority) {
              <div slListboxOption [value]="priority">
                <span slListboxIndicator></span>
                <span slListboxLabel>{{ priority }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ListboxAppearance {
  protected readonly priorities = ['Standard', 'Expedited', 'Critical'];
}
