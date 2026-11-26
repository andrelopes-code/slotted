import { Component } from '@angular/core';
import { SlButton, SlIconButton, SlToggleButton } from '@slotted/angular/button';
import { SlButtonGroup } from '@slotted/angular/button-group';
import { SlGlyph } from '@slotted/angular/icon';

@Component({
  selector: 'app-button-group-toggle',
  imports: [SlButton, SlButtonGroup, SlGlyph, SlIconButton, SlToggleButton],
  template: `
    <div slButtonGroup aria-label="Balances" tone="secondary" variant="outline">
      <button slButton>Refresh</button>
      <button slToggleButton defaultPressed>Auto-refresh</button>
      <button slIconButton aria-label="Download balances">
        <svg slGlyph name="download"></svg>
      </button>
    </div>
  `,
})
export class ButtonGroupToggle {}
