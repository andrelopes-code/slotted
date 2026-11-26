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
  selector: 'app-page-header-sizes',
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
      <header slPageHeader level="1" size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Warehouse operations</h1>
              <p slPageHeaderSubheading>size lg, level 1: the landing screen of a module</p>
            </div>
          </div>
        </div>
      </header>
      <header slPageHeader level="2" size="md">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h2 slPageHeaderHeading>Inbound shipments</h2>
              <p slPageHeaderSubheading>size md, level 2: the title of a screen</p>
            </div>
          </div>
        </div>
      </header>
      <header slPageHeader level="3" size="sm">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h3 slPageHeaderHeading>Dock schedule</h3>
              <p slPageHeaderSubheading>size sm, level 3: a header inside a pane</p>
            </div>
          </div>
        </div>
      </header>
    </div>
  `,
})
export class PageHeaderSizes {}
