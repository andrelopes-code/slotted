import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-text-box',
  imports: [SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="6">
      <div slStack [gap]="3">
        <span slText size="xs" tone="muted">Full line box: the two tops do not meet</span>
        <div slInline align="start" [gap]="3">
          <span slText size="3xl">37</span>
          <span slText size="sm">Orders late</span>
        </div>
      </div>
      <div slStack [gap]="3">
        <span slText size="xs" tone="muted">
          Trimmed to the capitals: both start at the cap height
        </span>
        <div slInline align="start" [gap]="3">
          <span slText size="3xl" textBox="both">37</span>
          <span slText size="sm" textBox="both">Orders late</span>
        </div>
      </div>
      <div slStack [gap]="3">
        <span slText size="xs" tone="muted">
          Trimmed to the lowercase: both start at the x-height
        </span>
        <div slInline align="start" [gap]="3">
          <span slText size="3xl" [textBox]="{ trim: 'both', edge: 'ex' }">37</span>
          <span slText size="sm" [textBox]="{ trim: 'both', edge: 'ex' }">Orders late</span>
        </div>
      </div>
    </div>
  `,
})
export class TypographyTextBox {}
