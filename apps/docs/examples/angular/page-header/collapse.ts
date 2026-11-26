import { Component } from '@angular/core';
import {
  SlPageHeader,
  SlPageHeaderArea,
  SlPageHeaderContent,
  SlPageHeaderControls,
  SlPageHeaderDescription,
  SlPageHeaderHeading,
  SlPageHeaderPin,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
  SlPageHeaderToggle,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-page-header-collapse',
  imports: [
    SlPageHeader,
    SlPageHeaderArea,
    SlPageHeaderContent,
    SlPageHeaderControls,
    SlPageHeaderDescription,
    SlPageHeaderHeading,
    SlPageHeaderPin,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlPageHeaderToggle,
    SlStack,
  ],
  template: `
    <div slStack [gap]="6">
      <header slPageHeader collapse="scroll">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Inbound shipments</h1>
              <p slPageHeaderSubheading>collapse scroll, the default</p>
            </div>
          </div>
        </div>
        <div slPageHeaderArea>
          <div slPageHeaderContent>
            <p slPageHeaderDescription>
              Shipments from 14 carriers due at the Tacoma dock this week. The area folds when the
              page scrolls past it, and the toggle folds it at rest.
            </p>
          </div>
        </div>
        <div slPageHeaderControls>
          <button slPageHeaderToggle></button>
          <button slPageHeaderPin></button>
        </div>
      </header>
      <header slPageHeader collapse="manual">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Outbound shipments</h1>
              <p slPageHeaderSubheading>collapse manual, the whole header stays</p>
            </div>
          </div>
        </div>
        <div slPageHeaderArea>
          <div slPageHeaderContent>
            <p slPageHeaderDescription>
              Orders loaded for the Reno and Portland routes. Scrolling never moves this area; only
              the toggle, the pin and the application do.
            </p>
          </div>
        </div>
        <div slPageHeaderControls>
          <button slPageHeaderToggle></button>
          <button slPageHeaderPin></button>
        </div>
      </header>
    </div>
  `,
})
export class PageHeaderCollapse {}
