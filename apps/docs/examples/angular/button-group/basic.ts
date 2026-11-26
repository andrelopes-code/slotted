import { Component } from '@angular/core';
import { SlButton, SlIconButton } from '@slotted/angular/button';
import { SlButtonGroup } from '@slotted/angular/button-group';
import { SlGlyph } from '@slotted/angular/icon';

@Component({
  selector: 'app-button-group-basic',
  imports: [SlButton, SlButtonGroup, SlGlyph, SlIconButton],
  template: `
    <div slButtonGroup aria-label="Order actions" tone="secondary" variant="outline">
      <button slButton>Approve</button>
      <button slButton>Hold</button>
      <button slButton>Ship</button>
      <button slIconButton aria-label="More order actions">
        <svg slGlyph name="ellipsis"></svg>
      </button>
    </div>
  `,
})
export class ButtonGroupBasic {}
