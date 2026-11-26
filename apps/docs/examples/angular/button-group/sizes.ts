import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlButtonGroup } from '@slotted/angular/button-group';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-button-group-sizes',
  imports: [SlButton, SlButtonGroup, SlStack],
  template: `
    <div slStack [gap]="3">
      <div slButtonGroup aria-label="Small" size="sm" tone="secondary" variant="outline">
        <button slButton>Edit</button>
        <button slButton>Copy</button>
        <button slButton>Archive</button>
      </div>
      <div slButtonGroup aria-label="Medium" size="md" tone="secondary" variant="outline">
        <button slButton>Edit</button>
        <button slButton>Copy</button>
        <button slButton>Archive</button>
      </div>
      <div slButtonGroup aria-label="Large" size="lg" tone="secondary" variant="outline">
        <button slButton>Edit</button>
        <button slButton>Copy</button>
        <button slButton>Archive</button>
      </div>
    </div>
  `,
})
export class ButtonGroupSizes {}
