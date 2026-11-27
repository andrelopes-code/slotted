import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-icon-container-size',
  imports: [SlGlyph, SlIcon, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline align="center" [gap]="3">
        <span slIcon><svg slGlyph name="inbox"></svg></span>
        <span slIcon><svg slGlyph name="search"></svg></span>
        <span slIcon size="lg"><svg slGlyph name="bell"></svg></span>
        <span slText size="sm">No container</span>
      </div>
      <div style="--slotted-icon-size: var(--slotted-control-icon-size-sm)">
        <div slInline align="center" [gap]="3">
          <span slIcon><svg slGlyph name="inbox"></svg></span>
          <span slIcon><svg slGlyph name="search"></svg></span>
          <span slIcon size="lg"><svg slGlyph name="bell"></svg></span>
          <span slText size="sm">Container sets sm</span>
        </div>
      </div>
    </div>
  `,
})
export class IconContainerSizeExample {}
