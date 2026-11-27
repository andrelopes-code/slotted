import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-icon-named',
  imports: [SlGlyph, SlIcon, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div slInline align="center" [gap]="2">
        <span slIcon tone="success"><svg slGlyph name="circle-check"></svg></span>
        <span slText>Invoice NW-2204 paid</span>
      </div>
      <div slInline align="center" [gap]="2">
        <span slText>Invoice NW-2207</span>
        <span slIcon label="Payment failed" tone="danger"><svg slGlyph name="circle-x"></svg></span>
      </div>
      <div slInline align="center" [gap]="2">
        <span slText>Invoice NW-2210</span>
        <span slIcon aria-label="Awaiting approval" tone="info">
          <svg slGlyph name="clock"></svg>
        </span>
      </div>
    </div>
  `,
})
export class IconNamedExample {}
