import { Component } from '@angular/core';
import { SlButton, SlButtonStart, SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import { provideToolbarDefaults, SlToolbar } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-defaults',
  imports: [SlButton, SlButtonStart, SlGlyph, SlIconButton, SlStack, SlToolbar],
  providers: [provideToolbarDefaults({ size: 'sm', variant: 'outline' })],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Inventory actions">
        <button slButton>
          <span slButtonStart><svg slGlyph name="plus"></svg></span>
          Count
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="pencil"></svg></span>
          Adjust
        </button>
        <button slIconButton aria-label="Download stock sheet">
          <svg slGlyph name="download"></svg>
        </button>
      </div>
      <div slToolbar aria-label="Inventory actions, frameless" size="lg" variant="plain">
        <button slButton>
          <span slButtonStart><svg slGlyph name="plus"></svg></span>
          Count
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="pencil"></svg></span>
          Adjust
        </button>
        <button slIconButton aria-label="Download stock sheet">
          <svg slGlyph name="download"></svg>
        </button>
      </div>
    </div>
  `,
})
export class ToolbarDefaults {}
