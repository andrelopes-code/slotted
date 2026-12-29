import { Component } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import {
  SlFab,
  SlFabAction,
  SlFabActions,
  SlFabButton,
  SlFabIcon,
  SlFabLabel,
} from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-fab-links',
  imports: [
    SlContainer,
    SlFab,
    SlFabAction,
    SlFabActions,
    SlFabButton,
    SlFabIcon,
    SlFabLabel,
    SlGlyph,
    SlIcon,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlText,
  ],
  template: `
    <div>
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Reports</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <p slText style="padding-block: var(--slotted-space-6)">
          Each report opens at an address of its own, so it can be shared and reopened.
        </p>
      </div>

      <div slFab placement="bottom-start" tone="secondary">
        <a slFabButton href="#price-list">
          <span slFabIcon>
            <span slIcon><svg slGlyph name="download"></svg></span>
          </span>
          <span slFabLabel>Price list</span>
        </a>
      </div>

      <div slFab>
        <button slFabButton>
          <span slFabIcon>
            <span slIcon><svg slGlyph name="plus"></svg></span>
          </span>
          <span slFabLabel>New report</span>
        </button>

        <div slFabActions>
          <a slFabAction href="#sales">
            <span slFabIcon>
              <span slIcon><svg slGlyph name="trending-up"></svg></span>
            </span>
            <span slFabLabel>Sales</span>
          </a>
          <a slFabAction data-router="payroll" href="#payroll">
            <span slFabIcon>
              <span slIcon><svg slGlyph name="calendar"></svg></span>
            </span>
            <span slFabLabel>Payroll</span>
          </a>
        </div>
      </div>
    </div>
  `,
})
export class FabLinks {}
