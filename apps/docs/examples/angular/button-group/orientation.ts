import { Component } from '@angular/core';
import { SlButton, SlIconButton } from '@slotted/angular/button';
import { SlButtonGroup } from '@slotted/angular/button-group';
import { SlGlyph } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';

@Component({
  selector: 'app-button-group-orientation',
  imports: [SlButton, SlButtonGroup, SlGlyph, SlIconButton, SlInline],
  template: `
    <div slInline [gap]="6">
      <div
        slButtonGroup
        aria-label="Shipment actions"
        orientation="vertical"
        tone="secondary"
        variant="outline"
      >
        <button slButton>Track</button>
        <button slButton>Reroute</button>
        <button slButton>Cancel</button>
      </div>
      <div
        slButtonGroup
        aria-label="Row actions"
        orientation="vertical"
        tone="secondary"
        variant="ghost"
      >
        <button slIconButton aria-label="Copy tracking number">
          <svg slGlyph name="copy"></svg>
        </button>
        <button slIconButton aria-label="Download label">
          <svg slGlyph name="download"></svg>
        </button>
        <button slIconButton aria-label="Delete shipment">
          <svg slGlyph name="trash"></svg>
        </button>
      </div>
    </div>
  `,
})
export class ButtonGroupOrientation {}
