import { Component } from '@angular/core';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-width',
  imports: [SlCard, SlCardBody, SlPage, SlPageBody, SlStack, SlText],
  template: `<div slStack [gap]="6">
    @for (width of widths; track width) {
      <div slPage landmark="none" [width]="width">
        <div slPageBody>
          <div slCard>
            <div slCardBody>
              <p slText>{{ width }}</p>
            </div>
          </div>
        </div>
      </div>
    }
  </div>`,
})
export class PageWidthExample {
  protected readonly widths = ['measure', 'content', 'wide', 'full', 'bleed'] as const;
}
