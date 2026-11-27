import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-element',
  imports: [SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <p slText>Invoices are issued on the first working day of each month.</p>
      <time slText dateTime="2026-03-02" tone="muted">March 2, 2026</time>
    </div>
  `,
})
export class TypographyElement {}
