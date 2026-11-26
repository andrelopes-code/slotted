import { Component } from '@angular/core';
import {
  providePageHeaderDefaults,
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-page-header-defaults',
  imports: [
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlStack,
  ],
  providers: [
    providePageHeaderDefaults({
      collapse: 'manual',
      level: '2',
      material: true,
      size: 'sm',
      variant: 'floating',
    }),
  ],
  template: `
    <div slStack [gap]="4">
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h2 slPageHeaderHeading>Inbound shipments</h2>
              <p slPageHeaderSubheading>Takes every default of the provider</p>
            </div>
          </div>
        </div>
      </header>
      <header slPageHeader level="1" size="lg" variant="band">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Warehouse operations</h1>
              <p slPageHeaderSubheading>States level, size and variant itself</p>
            </div>
          </div>
        </div>
      </header>
    </div>
  `,
})
export class PageHeaderDefaults {}
