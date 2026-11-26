import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlButtonGroup } from '@slotted/angular/button-group';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-button-group-align',
  imports: [SlButton, SlButtonGroup, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <p slText size="sm" tone="muted">auto</p>
      <div slButtonGroup aria-label="Auto" tone="secondary" variant="outline">
        <button slButton size="sm">Hold</button>
        <button slButton size="lg">Release</button>
      </div>
      <p slText size="sm" tone="muted">start</p>
      <div slButtonGroup align="start" aria-label="Start" tone="secondary" variant="outline">
        <button slButton size="sm">Hold</button>
        <button slButton size="lg">Release</button>
      </div>
      <p slText size="sm" tone="muted">center</p>
      <div slButtonGroup align="center" aria-label="Center" tone="secondary" variant="outline">
        <button slButton size="sm">Hold</button>
        <button slButton size="lg">Release</button>
      </div>
      <p slText size="sm" tone="muted">end</p>
      <div slButtonGroup align="end" aria-label="End" tone="secondary" variant="outline">
        <button slButton size="sm">Hold</button>
        <button slButton size="lg">Release</button>
      </div>
      <p slText size="sm" tone="muted">stretch</p>
      <div slButtonGroup align="stretch" aria-label="Stretch" tone="secondary" variant="outline">
        <button slButton size="sm">Hold</button>
        <button slButton size="lg">Release</button>
      </div>
    </div>
  `,
})
export class ButtonGroupAlign {}
