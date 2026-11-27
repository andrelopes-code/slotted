import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-icon-basic',
  imports: [SlGlyph, SlIcon, SlInline, SlText],
  template: `
    <div slInline align="center" [gap]="2">
      <span slIcon tone="success"><svg slGlyph name="circle-check"></svg></span>
      <span slText>Shipment NW-4821 delivered to Rotterdam</span>
    </div>
  `,
})
export class IconBasicExample {}
