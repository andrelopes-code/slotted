import { Component } from '@angular/core';
import { SlAspectRatio } from '@slotted/angular/aspect-ratio';
import { SlButton } from '@slotted/angular/button';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlPage, SlPageBody, SlPageFooter } from '@slotted/angular/page';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-scroll',
  imports: [
    SlAspectRatio,
    SlButton,
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlHeading,
    SlPage,
    SlPageBody,
    SlPageFooter,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlText,
  ],
  template: `<div slAspectRatio ratio="video">
    <div slPage landmark="none" scroll="self">
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle><h1 slPageHeaderHeading>Reno warehouse shift</h1></div>
          </div>
        </div>
      </header>
      <div slPageBody>
        <div slCard>
          <div slCardHeader><h2 slHeading size="md">Receiving</h2></div>
          <div slCardBody>
            <p slText>Eleven pallets arrived at dock 3 from Aurora Logistics.</p>
          </div>
        </div>
        <div slCard>
          <div slCardHeader><h2 slHeading size="md">Putaway</h2></div>
          <div slCardBody>
            <p slText>Reserve racks A-12 to A-18 are assigned to the pallets.</p>
          </div>
        </div>
        <div slCard>
          <div slCardHeader><h2 slHeading size="md">Picking</h2></div>
          <div slCardBody><p slText>Four orders for the Reno route wait for a picker.</p></div>
        </div>
        <div slCard>
          <div slCardHeader><h2 slHeading size="md">Shipping</h2></div>
          <div slCardBody><p slText>The carrier collects the Reno route at 16:30.</p></div>
        </div>
      </div>
      <footer slPageFooter><button slButton tone="accent">Close shift</button></footer>
    </div>
  </div>`,
})
export class PageScrollExample {}
