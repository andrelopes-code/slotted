import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-icon-sizes',
  imports: [SlGlyph, SlIcon, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div slInline align="center" [gap]="3">
        <span slIcon size="text"><svg slGlyph name="bell"></svg></span>
        <span slText size="sm">text</span>
      </div>
      <div slInline align="center" [gap]="3">
        <span slIcon size="sm"><svg slGlyph name="bell"></svg></span>
        <span slText size="sm">sm</span>
      </div>
      <div slInline align="center" [gap]="3">
        <span slIcon size="md"><svg slGlyph name="bell"></svg></span>
        <span slText size="sm">md (default)</span>
      </div>
      <div slInline align="center" [gap]="3">
        <span slIcon size="lg"><svg slGlyph name="bell"></svg></span>
        <span slText size="sm">lg</span>
      </div>
    </div>
  `,
})
export class IconSizesExample {}
