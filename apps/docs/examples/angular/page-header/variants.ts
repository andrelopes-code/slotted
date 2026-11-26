import { Component } from '@angular/core';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-page-header-variants',
  imports: [
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <header slPageHeader variant="band">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Inbound shipments</h1>
              <p slPageHeaderSubheading>band: a strip with a hairline under it</p>
            </div>
          </div>
        </div>
      </header>
      <header slPageHeader variant="plain">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Vendor invoices</h1>
              <p slPageHeaderSubheading>plain: no ground until content passes under it</p>
            </div>
          </div>
        </div>
      </header>
      <header slPageHeader variant="floating">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Cycle counts</h1>
              <p slPageHeaderSubheading>floating: a rounded box with its own frame</p>
            </div>
          </div>
        </div>
      </header>
    </div>
  `,
})
export class PageHeaderVariants {}
