import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlButtonGroup } from '@slotted/angular/button-group';

@Component({
  selector: 'app-button-group-full-width',
  imports: [SlButton, SlButtonGroup],
  template: `
    <div slButtonGroup aria-label="Checkout" fullWidth tone="secondary" variant="outline">
      <button slButton>Pay by card</button>
      <button slButton>Bank transfer</button>
      <button slButton>Invoice</button>
    </div>
  `,
})
export class ButtonGroupFullWidth {}
