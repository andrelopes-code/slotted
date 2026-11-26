import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTagsInput } from '@slotted/angular/tags-input';

@Component({
  selector: 'app-tags-input-pending',
  imports: [SlStack, SlTagsInput],
  template: `
    <div slStack [gap]="4">
      <sl-tags-input aria-label="To" pendingOnBlur="commit" placeholder="Becomes a value on blur" />
      <sl-tags-input aria-label="Filter" pendingOnBlur="keep" placeholder="Stays as text on blur" />
      <sl-tags-input aria-label="Note" pendingOnBlur="discard" placeholder="Is emptied on blur" />
    </div>
  `,
})
export class TagsInputPending {}
