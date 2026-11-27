import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-icon-direction',
  imports: [SlGlyph, SlIcon, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div dir="ltr">
        <div slStack [gap]="2">
          <span slText size="sm" tone="muted">Left to right</span>
          <div slInline align="center" [gap]="4">
            <div slInline align="center" [gap]="2">
              <span slIcon directional><svg slGlyph name="arrow-right"></svg></span>
              <span slText size="sm">Directional</span>
            </div>
            <div slInline align="center" [gap]="2">
              <span slIcon><svg slGlyph name="arrow-right"></svg></span>
              <span slText size="sm">Fixed</span>
            </div>
          </div>
        </div>
      </div>
      <div dir="rtl">
        <div slStack [gap]="2">
          <span slText size="sm" tone="muted">Right to left</span>
          <div slInline align="center" [gap]="4">
            <div slInline align="center" [gap]="2">
              <span slIcon directional><svg slGlyph name="arrow-right"></svg></span>
              <span slText size="sm">Directional</span>
            </div>
            <div slInline align="center" [gap]="2">
              <span slIcon><svg slGlyph name="arrow-right"></svg></span>
              <span slText size="sm">Fixed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class IconDirectionExample {}
