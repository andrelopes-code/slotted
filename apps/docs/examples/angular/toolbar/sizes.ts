import { Component } from '@angular/core';
import { SlButton, SlButtonStart, SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import { SlToolbar, SlToolbarSeparator } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-sizes',
  imports: [SlButton, SlButtonStart, SlGlyph, SlIconButton, SlStack, SlToolbar, SlToolbarSeparator],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Stock report, small" size="sm" variant="outline">
        <button slIconButton aria-label="Previous week">
          <svg slGlyph name="chevron-left"></svg>
        </button>
        <button slIconButton aria-label="Next week">
          <svg slGlyph name="chevron-right"></svg>
        </button>
        <div slToolbarSeparator></div>
        <button slButton>
          <span slButtonStart><svg slGlyph name="download"></svg></span>
          Export
        </button>
      </div>
      <div slToolbar aria-label="Stock report, medium" size="md" variant="outline">
        <button slIconButton aria-label="Previous week">
          <svg slGlyph name="chevron-left"></svg>
        </button>
        <button slIconButton aria-label="Next week">
          <svg slGlyph name="chevron-right"></svg>
        </button>
        <div slToolbarSeparator></div>
        <button slButton>
          <span slButtonStart><svg slGlyph name="download"></svg></span>
          Export
        </button>
      </div>
      <div slToolbar aria-label="Stock report, large" size="lg" variant="outline">
        <button slIconButton aria-label="Previous week">
          <svg slGlyph name="chevron-left"></svg>
        </button>
        <button slIconButton aria-label="Next week">
          <svg slGlyph name="chevron-right"></svg>
        </button>
        <div slToolbarSeparator></div>
        <button slButton>
          <span slButtonStart><svg slGlyph name="download"></svg></span>
          Export
        </button>
      </div>
    </div>
  `,
})
export class ToolbarSizes {}
