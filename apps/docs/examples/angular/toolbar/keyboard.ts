import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCheckbox } from '@slotted/angular/checkbox';
import { SlLink } from '@slotted/angular/link';
import { SlStack } from '@slotted/angular/stack';
import { SlToolbar, SlToolbarSeparator } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-keyboard',
  imports: [SlButton, SlCheckbox, SlLink, SlStack, SlToolbar, SlToolbarSeparator],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Shipment list" variant="outline">
        <button slButton variant="ghost">Refresh</button>
        <div slCheckbox>Include drafts</div>
        <div slToolbarSeparator></div>
        <a slLink href="#shipping-rules">Shipping rules</a>
      </div>
      <div slToolbar aria-label="Pages, no wrap" [loop]="false" variant="outline">
        <button slButton variant="ghost">Previous page</button>
        <button slButton variant="ghost">Next page</button>
      </div>
    </div>
  `,
})
export class ToolbarKeyboard {}
