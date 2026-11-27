import { Component } from '@angular/core';
import { SlAlert, SlAlertActions, SlAlertContent, SlAlertTitle } from '@slotted/angular/alert';
import { SlButton } from '@slotted/angular/button';
import {
  SlDetailPanel,
  SlDetailPanelBanner,
  SlDetailPanelBody,
  SlDetailPanelSection,
} from '@slotted/angular/detail-panel';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderMarks,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlTag, SlTagBody } from '@slotted/angular/tag';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-detail-panel-banner',
  imports: [
    SlAlert,
    SlAlertActions,
    SlAlertContent,
    SlAlertTitle,
    SlButton,
    SlDetailPanel,
    SlDetailPanelBanner,
    SlDetailPanelBody,
    SlDetailPanelSection,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderMarks,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlTag,
    SlTagBody,
    SlText,
  ],
  template: `
    <article slDetailPanel recordKey="SO-2026-01842">
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Sales order SO-2026-01842</h1>
              <div slPageHeaderMarks>
                <span slTag tone="warning"><span slTagBody>Awaiting payment</span></span>
              </div>
              <p slPageHeaderSubheading>Meridian Controls Group</p>
            </div>
          </div>
        </div>
      </header>
      <div slDetailPanelBody>
        <div slDetailPanelBanner>
          <section slAlert tone="warning">
            <div slAlertContent>
              <div slAlertTitle>Marta Silva registered a payment two minutes ago</div>
            </div>
            <div slAlertActions>
              <button slButton size="sm" tone="warning">Reload</button>
            </div>
          </section>
        </div>
        <ng-template slDetailPanelSection name="payments" label="Payments">
          <p slText size="sm">No payment registered. $4,280.00 is due on April 11, 2026.</p>
        </ng-template>
      </div>
    </article>
  `,
})
export class DetailPanelBannerExample {}
