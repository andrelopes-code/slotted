import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlButtonGroup } from '@slotted/angular/button-group';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-button-group-justify',
  imports: [SlButton, SlButtonGroup, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <p slText size="sm" tone="muted">start</p>
      <div slButtonGroup aria-label="Start" justify="start" tone="secondary" variant="outline">
        <button slButton>Discard</button>
        <button slButton>Save draft</button>
      </div>
      <p slText size="sm" tone="muted">center</p>
      <div slButtonGroup aria-label="Center" justify="center" tone="secondary" variant="outline">
        <button slButton>Discard</button>
        <button slButton>Save draft</button>
      </div>
      <p slText size="sm" tone="muted">end</p>
      <div slButtonGroup aria-label="End" justify="end" tone="secondary" variant="outline">
        <button slButton>Discard</button>
        <button slButton>Save draft</button>
      </div>
      <p slText size="sm" tone="muted">between</p>
      <div slButtonGroup aria-label="Between" justify="between" tone="secondary" variant="outline">
        <button slButton>Discard</button>
        <button slButton>Save draft</button>
        <button slButton>Submit</button>
      </div>
    </div>
  `,
})
export class ButtonGroupJustify {}
