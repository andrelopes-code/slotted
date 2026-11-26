import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlButtonGroup } from '@slotted/angular/button-group';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-button-group-variants',
  imports: [SlButton, SlButtonGroup, SlStack],
  template: `
    <div slStack [gap]="3">
      <div slButtonGroup aria-label="Solid" variant="solid">
        <button slButton>Day</button>
        <button slButton>Week</button>
        <button slButton>Month</button>
      </div>
      <div slButtonGroup aria-label="Outline" variant="outline">
        <button slButton>Open</button>
        <button slButton>Paid</button>
        <button slButton>Overdue</button>
      </div>
      <div slButtonGroup aria-label="Ghost" variant="ghost">
        <button slButton>Copy</button>
        <button slButton>Download</button>
        <button slButton>Share</button>
      </div>
    </div>
  `,
})
export class ButtonGroupVariants {}
