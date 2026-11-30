import { Component } from '@angular/core';
import { SlCard } from '@slotted/angular/card';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/**
 * A 2560-pixel screen drawn at 24 percent of its size, so each width has room
 * to differ. Narrower than the drawing, on a phone, the example scrolls
 * sideways. The column the body holds is drawn as an empty card.
 */
@Component({
  selector: 'app-page-width',
  imports: [SlCard, SlPage, SlPageBody, SlStack, SlText],
  template: `<div slStack [gap]="5" style="overflow-x: auto">
    @for (row of widths; track row.width) {
      <div slStack [gap]="2">
        <p slText size="sm">
          <strong>{{ row.width }}</strong> · {{ row.extent }}
        </p>
        <div style="inline-size: 2560px; zoom: 0.24">
          <div slPage ground="sunken" landmark="none" [width]="row.width">
            <div slPageBody>
              <div slCard style="block-size: 120px"></div>
            </div>
          </div>
        </div>
      </div>
    }
  </div>`,
})
export class PageWidthExample {
  protected readonly widths = [
    { width: 'measure', extent: '65 characters' },
    { width: 'content', extent: '56rem, 896 pixels' },
    { width: 'wide', extent: '80rem, 1280 pixels' },
    { width: 'full', extent: '120rem, 1920 pixels' },
    { width: 'bleed', extent: 'the whole screen' },
  ] as const;
}
