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
  SlPageHeaderPin,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
  SlPageHeaderToggle,
} from '@slotted/angular/page-header';

@Component({
  selector: 'app-page-header-when',
  imports: [
    SlButton,
    SlPageHeader,
    SlPageHeaderActions,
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
  ],
  template: `
    <header slPageHeader>
      <div slPageHeaderTitleArea>
        <div slPageHeaderTitleRow>
          <div slPageHeaderTitle>
            <h1 slPageHeaderHeading data-when="expanded">Third-quarter tax compliance report</h1>
            <h1 slPageHeaderHeading data-when="snapped">Tax compliance · Q3</h1>
            <p slPageHeaderSubheading data-when="expanded">Consolidated across the 14 branches</p>
          </div>
          <div slPageHeaderActions>
            <button slButton variant="outline">Export PDF</button>
          </div>
        </div>
      </div>
      <div slPageHeaderArea>
        <div slPageHeaderContent>
          <p slPageHeaderDescription>
            Sales, payroll, and excise tax reconciliation by branch, with the discrepancies flagged
            by internal audit and the remediation deadline for each one.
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
export class PageHeaderWhen {}
