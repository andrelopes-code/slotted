import { Component } from '@angular/core';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlPage, SlPageBody, providePageDefaults } from '@slotted/angular/page';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-defaults',
  imports: [SlCard, SlCardBody, SlPage, SlPageBody, SlStack, SlText],
  providers: [providePageDefaults({ ground: 'surface', width: 'content' })],
  template: `<div slStack [gap]="6">
    <div slPage landmark="none">
      <div slPageBody>
        <div slCard>
          <div slCardBody><p slText>Inherits surface and content.</p></div>
        </div>
      </div>
    </div>
    <div slPage landmark="none">
      <div slPageBody>
        <div slCard>
          <div slCardBody><p slText>Inherits the same two decisions.</p></div>
        </div>
      </div>
    </div>
    <div slPage ground="sunken" landmark="none" width="wide">
      <div slPageBody>
        <div slCard>
          <div slCardBody><p slText>States sunken and wide, which win.</p></div>
        </div>
      </div>
    </div>
  </div>`,
})
export class PageDefaultsExample {}
