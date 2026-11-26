import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlPageHeader,
  SlPageHeaderActions,
  SlPageHeaderArea,
  SlPageHeaderContent,
  SlPageHeaderControls,
  SlPageHeaderDescription,
  SlPageHeaderHeading,
  SlPageHeaderMarks,
  SlPageHeaderPin,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
  SlPageHeaderToggle,
} from '@slotted/angular/page-header';
import { SlTag, SlTagBody } from '@slotted/angular/tag';
import { SlToolbar } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-page-header-basic',
  imports: [
    SlButton,
    SlPageHeader,
    SlPageHeaderActions,
    SlPageHeaderArea,
    SlPageHeaderContent,
    SlPageHeaderControls,
    SlPageHeaderDescription,
    SlPageHeaderHeading,
    SlPageHeaderMarks,
    SlPageHeaderPin,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlPageHeaderToggle,
    SlTag,
    SlTagBody,
    SlToolbar,
  ],
  template: `
    <header slPageHeader>
      <div slPageHeaderTitleArea>
        <div slPageHeaderTitleRow>
          <div slPageHeaderTitle>
            <h1 slPageHeaderHeading>Purchase order PO-2026-004521</h1>
            <div slPageHeaderMarks>
              <span slTag tone="warning"><span slTagBody>Under review</span></span>
            </div>
            <p slPageHeaderSubheading>Aurora Logistics LLC</p>
          </div>
          <div slPageHeaderActions>
            <div slToolbar aria-label="Order actions">
              <button slButton variant="outline">Reject</button>
              <button slButton tone="accent">Approve</button>
            </div>
          </div>
        </div>
      </div>
      <div slPageHeaderArea>
        <div slPageHeaderContent>
          <p slPageHeaderDescription>
            Replenishment of 22.5-inch radial tires for the Tacoma fleet. Delivery is expected on
            September 24, 2026, with payment due 45 days after the invoice.
          </p>
        </div>
      </div>
      <div slPageHeaderControls>
        <button slPageHeaderToggle></button>
        <button slPageHeaderPin></button>
      </div>
    </header>
  `,
})
export class PageHeaderBasic {}
