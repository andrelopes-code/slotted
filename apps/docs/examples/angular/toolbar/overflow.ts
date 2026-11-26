import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlStack } from '@slotted/angular/stack';
import { SlToolbar } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-overflow',
  imports: [SlButton, SlStack, SlToolbar],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Order actions, wrapping" overflow="wrap" variant="outline">
        <button slButton variant="ghost">Duplicate</button>
        <button slButton variant="ghost">Reassign</button>
        <button slButton variant="ghost">Rename</button>
        <button slButton variant="ghost">Share</button>
        <button slButton variant="ghost">Archive</button>
      </div>
      <div slToolbar aria-label="Order actions, scrolling" overflow="scroll" variant="outline">
        <button slButton variant="ghost">Duplicate</button>
        <button slButton variant="ghost">Reassign</button>
        <button slButton variant="ghost">Rename</button>
        <button slButton variant="ghost">Share</button>
        <button slButton variant="ghost">Archive</button>
      </div>
    </div>
  `,
})
export class ToolbarOverflow {}
