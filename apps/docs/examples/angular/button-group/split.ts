import { Component } from '@angular/core';
import { SlButton, SlIconButton } from '@slotted/angular/button';
import { SlButtonGroup } from '@slotted/angular/button-group';
import { SlGlyph } from '@slotted/angular/icon';

@Component({
  selector: 'app-button-group-split',
  imports: [SlButton, SlButtonGroup, SlGlyph, SlIconButton],
  template: `
    <div slButtonGroup aria-label="Publish price list">
      <button slButton>Publish price list</button>
      <button slIconButton aria-label="Preview price list">
        <svg slGlyph name="eye"></svg>
      </button>
    </div>
  `,
})
export class ButtonGroupSplit {}
