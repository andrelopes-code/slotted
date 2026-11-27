import { Component } from '@angular/core';
import { SlAspectRatio } from '@slotted/angular/aspect-ratio';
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
  selector: 'app-page-fill',
  imports: [
    SlAspectRatio,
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
  template: `<div slStack [gap]="4">
    <p slText size="sm" tone="muted">fill</p>
    <div slAspectRatio ratio="video">
      <div slPage fill landmark="none" scroll="self">
        <header slPageHeader>
          <div slPageHeaderTitleArea>
            <div slPageHeaderTitleRow>
              <div slPageHeaderTitle><h1 slPageHeaderHeading>Receiving log</h1></div>
            </div>
          </div>
        </header>
        <div slPageBody>
          <div slCard>
            <div slCardHeader><h2 slHeading size="md">Dock 3</h2></div>
            <div slCardBody><p slText>Eleven pallets from Aurora Logistics.</p></div>
          </div>
        </div>
      </div>
    </div>
    <p slText size="sm" tone="muted">Without fill</p>
    <div slAspectRatio ratio="video">
      <div slPage landmark="none" scroll="self">
        <header slPageHeader>
          <div slPageHeaderTitleArea>
            <div slPageHeaderTitleRow>
              <div slPageHeaderTitle><h1 slPageHeaderHeading>Receiving log</h1></div>
            </div>
          </div>
        </header>
        <div slPageBody>
          <div slCard>
            <div slCardHeader><h2 slHeading size="md">Dock 3</h2></div>
            <div slCardBody><p slText>Eleven pallets from Aurora Logistics.</p></div>
          </div>
        </div>
      </div>
    </div>
  </div>`,
})
export class PageFillExample {}
