import { Component } from '@angular/core';
import { SlButton, SlButtonStart } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import { SlToolbar } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-overflow',
  imports: [SlButton, SlButtonStart, SlGlyph, SlStack, SlToolbar],
  template: `
    <div slStack [gap]="4">
      <div slToolbar aria-label="Order actions, wrapping" overflow="wrap" variant="outline">
        <button slButton>
          <span slButtonStart><svg slGlyph name="copy"></svg></span>
          Duplicate
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="person"></svg></span>
          Reassign
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="pencil"></svg></span>
          Rename
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="pin"></svg></span>
          Pin
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="file-archive"></svg></span>
          Archive
        </button>
      </div>
      <div slToolbar aria-label="Order actions, scrolling" overflow="scroll" variant="outline">
        <button slButton>
          <span slButtonStart><svg slGlyph name="copy"></svg></span>
          Duplicate
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="person"></svg></span>
          Reassign
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="pencil"></svg></span>
          Rename
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="pin"></svg></span>
          Pin
        </button>
        <button slButton>
          <span slButtonStart><svg slGlyph name="file-archive"></svg></span>
          Archive
        </button>
      </div>
    </div>
  `,
})
export class ToolbarOverflow {}
