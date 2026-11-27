import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-text-box',
  imports: [SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3" align="center">
        <span slText size="3xl">37</span>
        <span slText size="sm" tone="muted">orders late</span>
      </div>
      <div slInline [gap]="3" align="center">
        <span slText size="3xl" textBox="both">37</span>
        <span slText size="sm" textBox="both" tone="muted">orders late</span>
      </div>
      <div slInline [gap]="3" align="center">
        <span slText size="3xl" [textBox]="{ trim: 'both', edge: 'ex' }">37</span>
        <span slText size="sm" [textBox]="{ trim: 'both', edge: 'ex' }" tone="muted">
          orders late
        </span>
      </div>
    </div>
  `,
})
export class TypographyTextBox {}
