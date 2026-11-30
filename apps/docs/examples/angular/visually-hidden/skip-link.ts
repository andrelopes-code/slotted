import { Component } from '@angular/core';
import { SlLink } from '@slotted/angular/link';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';

@Component({
  selector: 'app-visually-hidden-skip-link',
  imports: [SlHeading, SlLink, SlStack, SlText, SlVisuallyHidden],
  template: `
    <div slStack [gap]="3">
      <span slVisuallyHidden focusable><a slLink href="#orders-today">Skip to the orders</a></span>
      <h2 slHeading id="orders-today" size="sm" tabindex="-1">Orders placed today</h2>
      <p slText size="sm" tone="muted">
        Press Tab: the link appears while it has focus. Press Enter: focus moves to the heading.
      </p>
    </div>
  `,
})
export class VisuallyHiddenSkipLink {}
