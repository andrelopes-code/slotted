import { Component } from '@angular/core';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-flow',
  imports: [SlCard, SlCardBody, SlPage, SlPageBody, SlStack, SlText],
  template: `<div slStack [gap]="6">
    <div slPage landmark="none" width="content">
      <div slPageBody flow="blocks">
        <div slCard>
          <div slCardBody><p slText>blocks: Receiving</p></div>
        </div>
        <div slCard>
          <div slCardBody><p slText>blocks: Putaway</p></div>
        </div>
        <div slCard>
          <div slCardBody><p slText>blocks: Picking</p></div>
        </div>
      </div>
    </div>
    <div slPage landmark="none" width="content">
      <div slPageBody flow="none">
        <div slCard>
          <div slCardBody><p slText>none: Receiving</p></div>
        </div>
        <div slCard>
          <div slCardBody><p slText>none: Putaway</p></div>
        </div>
        <div slCard>
          <div slCardBody><p slText>none: Picking</p></div>
        </div>
      </div>
    </div>
  </div>`,
})
export class PageFlowExample {}
