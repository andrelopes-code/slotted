import { Component } from '@angular/core';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-ground',
  imports: [
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlHeading,
    SlPage,
    SlPageBody,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlStack,
    SlText,
  ],
  template: `<div slStack [gap]="6">
    <div slPage ground="sunken" landmark="none">
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle><h1 slPageHeaderHeading>Sunken ground</h1></div>
          </div>
        </div>
      </header>
      <div slPageBody>
        <div slCard>
          <div slCardHeader><h2 slHeading size="md">Open orders</h2></div>
          <div slCardBody><p slText>38 orders wait for a carrier.</p></div>
        </div>
      </div>
    </div>
    <div slPage ground="surface" landmark="none">
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle><h1 slPageHeaderHeading>Surface ground</h1></div>
          </div>
        </div>
      </header>
      <div slPageBody>
        <div slCard>
          <div slCardHeader><h2 slHeading size="md">Open orders</h2></div>
          <div slCardBody><p slText>38 orders wait for a carrier.</p></div>
        </div>
      </div>
    </div>
  </div>`,
})
export class PageGroundExample {}
