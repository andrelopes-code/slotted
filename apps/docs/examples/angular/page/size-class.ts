import { Component } from '@angular/core';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlPage, SlPageBody, injectPageSizeClass } from '@slotted/angular/page';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-size-class-readout',
  imports: [SlText],
  template: `<p slText>Size class of this page: {{ sizeClass() }}</p>`,
})
class PageSizeClassReadout {
  protected readonly sizeClass = injectPageSizeClass();
}

@Component({
  selector: 'app-page-size-class',
  imports: [PageSizeClassReadout, SlCard, SlCardBody, SlPage, SlPageBody, SlText],
  template: `<div slPage landmark="none" width="content">
    <div slPageBody>
      <div slCard>
        <div slCardBody><app-page-size-class-readout /></div>
      </div>
    </div>
  </div>`,
})
export class PageSizeClassExample {}
