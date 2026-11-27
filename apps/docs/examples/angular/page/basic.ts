import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlPage, SlPageBody, SlPageFooter } from '@slotted/angular/page';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-basic',
  imports: [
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
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlText,
  ],
  template: `<div slPage landmark="none">
    <header slPageHeader>
      <div slPageHeaderTitleArea>
        <div slPageHeaderTitleRow>
          <div slPageHeaderTitle>
            <h1 slPageHeaderHeading>Purchase order PO-2026-004521</h1>
            <p slPageHeaderSubheading>Aurora Logistics LLC</p>
          </div>
        </div>
      </div>
    </header>
    <div slPageBody>
      <div slCard>
        <div slCardHeader><h2 slHeading size="md">Delivery</h2></div>
        <div slCardBody><p slText>Expected on September 24, 2026 at the Reno warehouse.</p></div>
      </div>
      <div slCard>
        <div slCardHeader><h2 slHeading size="md">Payment</h2></div>
        <div slCardBody><p slText>Due 45 days after the invoice, in US dollars.</p></div>
      </div>
    </div>
    <footer slPageFooter>
      <button slButton variant="outline">Reject</button
      ><button slButton tone="accent">Approve</button>
    </footer>
  </div>`,
})
export class PageBasicExample {}
