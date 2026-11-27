import { Component } from '@angular/core';
import { SlButton, SlButtonEnd, SlButtonStart } from '@slotted/angular/button';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';

@Component({
  selector: 'app-icon-in-button',
  imports: [SlButton, SlButtonEnd, SlButtonStart, SlGlyph, SlIcon, SlInline],
  template: `
    <div slInline [gap]="2">
      <button slButton>
        <span slButtonStart
          ><span slIcon><svg slGlyph name="download"></svg></span
        ></span>
        Export report
      </button>
      <button slButton tone="secondary" variant="outline">
        Continue to payment
        <span slButtonEnd>
          <span slIcon directional><svg slGlyph name="arrow-right"></svg></span>
        </span>
      </button>
    </div>
  `,
})
export class IconInButtonExample {}
