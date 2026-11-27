import { Component, signal } from '@angular/core';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import {
  SlDetailPanel,
  SlDetailPanelAside,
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
import { SlStack } from '@slotted/angular/stack';
import { SlSwitch } from '@slotted/angular/switch';
import { SlTag, SlTagBody } from '@slotted/angular/tag';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-detail-panel-loading',
  imports: [
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlDetailPanel,
    SlDetailPanelAside,
    SlDetailPanelBody,
    SlDetailPanelSection,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderMarks,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlStack,
    SlSwitch,
    SlTag,
    SlTagBody,
    SlText,
  ],
  template: `
    <div slStack [gap]="5">
      <span slSwitch [checked]="loading()" (checkedChange)="loading.set($event.value)"
        >The order is loading</span
      >
      <article slDetailPanel [loading]="loading()" recordKey="SO-2026-01842">
        <header slPageHeader [loading]="loading()">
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
          <ng-template slDetailPanelSection name="lines" label="Lines" [count]="3">
            <p slText size="sm">
              PT-200 pressure transmitter, VC-40 control valve and a calibration kit.
            </p>
          </ng-template>
          <ng-template slDetailPanelSection name="payments" label="Payments">
            <p slText size="sm">No payment registered. $4,280.00 is due on April 11, 2026.</p>
          </ng-template>
          <aside slDetailPanelAside>
            <div slDescriptionList>
              @for (field of fields; track field.term) {
                <div slDescriptionListItem>
                  <dt slDescriptionListTerm>{{ field.term }}</dt>
                  <dd slDescriptionListDescription>{{ field.value }}</dd>
                </div>
              }
            </div>
          </aside>
        </div>
      </article>
    </div>
  `,
})
export class DetailPanelLoadingExample {
  protected readonly loading = signal(true);

  protected readonly fields = [
    { term: 'Customer', value: 'Meridian Controls Group' },
    { term: 'Account owner', value: 'Marta Silva' },
    { term: 'Payment terms', value: 'Net 30' },
    { term: 'Total', value: '$4,280.00' },
  ];
}
