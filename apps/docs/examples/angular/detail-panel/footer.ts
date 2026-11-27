import { Component } from '@angular/core';
import { SlActionBar, SlActionBarAction, SlActionBarActions } from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import {
  SlDetailPanel,
  SlDetailPanelBody,
  SlDetailPanelFooter,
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

@Component({
  selector: 'app-detail-panel-footer',
  imports: [
    SlActionBar,
    SlActionBarAction,
    SlActionBarActions,
    SlButton,
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlDetailPanel,
    SlDetailPanelBody,
    SlDetailPanelFooter,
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
  ],
  template: `
    <article slDetailPanel scroll="self" recordKey="SO-2026-01842" style="block-size: 24rem">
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
        <ng-template slDetailPanelSection name="lines" label="Lines" [count]="6">
          <div slDescriptionList>
            @for (line of lines; track line.term) {
              <div slDescriptionListItem>
                <dt slDescriptionListTerm>{{ line.term }}</dt>
                <dd slDescriptionListDescription>{{ line.value }}</dd>
              </div>
            }
          </div>
        </ng-template>
        <ng-template slDetailPanelSection name="history" label="History">
          <div slDescriptionList>
            @for (event of history; track event.term) {
              <div slDescriptionListItem>
                <dt slDescriptionListTerm>{{ event.term }}</dt>
                <dd slDescriptionListDescription>{{ event.value }}</dd>
              </div>
            }
          </div>
        </ng-template>
      </div>
      <footer slDetailPanelFooter>
        <div slActionBar aria-label="Order actions" variant="plain">
          <div slActionBarActions>
            <div slActionBarAction><button slButton variant="ghost">Close</button></div>
            <div slActionBarAction><button slButton tone="accent">Record payment</button></div>
          </div>
        </div>
      </footer>
    </article>
  `,
})
export class DetailPanelFooterExample {
  protected readonly lines = [
    { term: 'PT-200 pressure transmitter', value: '12 × $184.00' },
    { term: 'VC-40 control valve', value: '4 × $392.00' },
    { term: 'Calibration kit', value: '1 × $504.00' },
    { term: 'FM-12 flow meter', value: '6 × $641.00' },
    { term: 'Mounting bracket', value: '24 × $18.50' },
    { term: 'Cable gland set', value: '10 × $32.00' },
  ];

  protected readonly history = [
    { term: 'March 12', value: 'Created by Marta Silva' },
    { term: 'March 13', value: 'Credit approved by Finance' },
    { term: 'March 14', value: 'Picked at the Reno warehouse' },
    { term: 'March 15', value: 'Invoice INV-20877 issued' },
    { term: 'March 16', value: 'Reminder sent to the customer' },
  ];
}
