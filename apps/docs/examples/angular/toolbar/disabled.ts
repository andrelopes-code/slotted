import { Component } from '@angular/core';
import { SlButton, SlButtonStart, SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import { SlToolbar, SlToolbarSeparator } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-disabled',
  imports: [SlButton, SlButtonStart, SlGlyph, SlIconButton, SlStack, SlToolbar, SlToolbarSeparator],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Closed period, March 2026" variant="outline">
        <button slIconButton aria-label="Edit entries" disabled>
          <svg slGlyph name="pencil"></svg>
        </button>
        <div slToolbarSeparator></div>
        <button slIconButton aria-label="Delete entries" disabled tone="danger">
          <svg slGlyph name="trash"></svg>
        </button>
      </div>
      <div slToolbar aria-label="Invoice INV-2041" variant="outline">
        <button slButton>
          <span slButtonStart><svg slGlyph name="external"></svg></span>
          Send
        </button>
        <button slButton disabled focusableWhenDisabled>
          <span slButtonStart><svg slGlyph name="circle-x"></svg></span>
          Void
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="file-text"></svg></span>
          Print
        </button>
      </div>
    </div>
  `,
})
export class ToolbarDisabled {}
