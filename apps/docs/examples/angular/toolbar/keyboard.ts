import { Component } from '@angular/core';
import { SlButton, SlButtonStart, SlIconButton } from '@slotted/angular/button';
import { SlCheckbox } from '@slotted/angular/checkbox';
import { SlGlyph } from '@slotted/angular/icon';
import { SlLink } from '@slotted/angular/link';
import { SlStack } from '@slotted/angular/stack';
import { SlToolbar, SlToolbarSeparator } from '@slotted/angular/toolbar';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-toolbar-keyboard',
  imports: [
    SlButton,
    SlButtonStart,
    SlCheckbox,
    SlGlyph,
    SlIconButton,
    SlLink,
    SlStack,
    SlText,
    SlToolbar,
    SlToolbarSeparator,
  ],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Shipment list" variant="outline">
        <button slButton>
          <span slButtonStart><svg slGlyph name="rotate-ccw"></svg></span>
          Refresh
        </button>
        <div slCheckbox>Include drafts</div>
        <div slToolbarSeparator></div>
        <a slLink href="#shipping-rules">Shipping rules</a>
      </div>
      <div slToolbar aria-label="Shipment pages" [loop]="false" variant="outline">
        <button slIconButton aria-label="Previous page">
          <svg slGlyph name="chevron-left"></svg>
        </button>
        <span slText size="sm" tone="muted">Page 3 of 12</span>
        <button slIconButton aria-label="Next page">
          <svg slGlyph name="chevron-right"></svg>
        </button>
      </div>
    </div>
  `,
})
export class ToolbarKeyboard {}
