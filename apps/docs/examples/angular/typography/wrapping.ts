import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-wrapping',
  imports: [SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Normal</span>
        <span slText wrap="normal">Orders placed before 2 pm ship the same working day.</span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Balance</span>
        <span slText wrap="balance">Orders placed before 2 pm ship the same working day.</span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Pretty</span>
        <span slText wrap="pretty">Orders placed before 2 pm ship the same working day.</span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">No wrap</span>
        <span slText wrap="nowrap">Orders placed before 2 pm ship the same working day.</span>
      </div>
    </div>
  `,
})
export class TypographyWrapping {}
