import { Component } from '@angular/core';
import { SlButton, SlButtonStart, SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import { SlToolbar } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-variant',
  imports: [SlButton, SlButtonStart, SlGlyph, SlIconButton, SlStack, SlToolbar],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Shipment SHP-3318, plain" variant="plain">
        <button slButton>
          <span slButtonStart><svg slGlyph name="file-text"></svg></span>
          Packing slip
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="download"></svg></span>
          Label
        </button>
        <button slIconButton aria-label="Copy tracking number">
          <svg slGlyph name="copy"></svg>
        </button>
      </div>
      <div slToolbar aria-label="Shipment SHP-3318, framed" variant="outline">
        <button slButton>
          <span slButtonStart><svg slGlyph name="file-text"></svg></span>
          Packing slip
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="download"></svg></span>
          Label
        </button>
        <button slIconButton aria-label="Copy tracking number">
          <svg slGlyph name="copy"></svg>
        </button>
      </div>
    </div>
  `,
})
export class ToolbarVariant {}
