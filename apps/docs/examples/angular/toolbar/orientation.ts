import { Component } from '@angular/core';
import { SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import { SlToolbar, SlToolbarSeparator } from '@slotted/angular/toolbar';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-toolbar-orientation',
  imports: [SlGlyph, SlIconButton, SlInline, SlText, SlToolbar, SlToolbarSeparator],
  template: `
    <div slInline align="start" [gap]="8">
      <div slToolbar aria-label="Invoice INV-2041" variant="outline">
        <button slIconButton aria-label="Previous page">
          <svg slGlyph name="chevron-left"></svg>
        </button>
        <span slText size="sm" tone="muted">Page 2 of 3</span>
        <button slIconButton aria-label="Next page">
          <svg slGlyph name="chevron-right"></svg>
        </button>
        <div slToolbarSeparator></div>
        <button slIconButton aria-label="Download invoice">
          <svg slGlyph name="download"></svg>
        </button>
      </div>
      <div slToolbar aria-label="Warehouse map" orientation="vertical" variant="outline">
        <button slIconButton aria-label="Zoom in">
          <svg slGlyph name="plus"></svg>
        </button>
        <button slIconButton aria-label="Zoom out">
          <svg slGlyph name="minus"></svg>
        </button>
        <div slToolbarSeparator></div>
        <button slIconButton aria-label="Fit to screen">
          <svg slGlyph name="maximize"></svg>
        </button>
      </div>
    </div>
  `,
})
export class ToolbarOrientation {}
