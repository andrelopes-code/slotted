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
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';
import { SlTag, SlTagBody } from '@slotted/angular/tag';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-detail-panel-sizes',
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
    SlSegment,
    SlSegmentedControl,
    SlStack,
    SlTag,
    SlTagBody,
    SlText,
  ],
  template: `
    <div slStack [gap]="5">
      <div
        slSegmentedControl
        aria-label="Panel size"
        [value]="size()"
        (valueChange)="change($event)"
      >
        <label slSegment value="sm">Small</label>
        <label slSegment value="md">Medium</label>
        <label slSegment value="lg">Large</label>
      </div>
      <article slDetailPanel [size]="size()" recordKey="SO-2026-01842">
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
          <ng-template slDetailPanelSection name="lines" label="Lines" [count]="3">
            <div slDescriptionList>
              @for (line of lines; track line.term) {
                <div slDescriptionListItem>
                  <dt slDescriptionListTerm>{{ line.term }}</dt>
                  <dd slDescriptionListDescription>{{ line.value }}</dd>
                </div>
              }
            </div>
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
export class DetailPanelSizesExample {
  protected readonly size = signal<'sm' | 'md' | 'lg'>('md');

  protected readonly fields = [
    { term: 'Customer', value: 'Meridian Controls Group' },
    { term: 'Account owner', value: 'Marta Silva' },
    { term: 'Payment terms', value: 'Net 30' },
    { term: 'Total', value: '$4,280.00' },
  ];

  protected readonly lines = [
    { term: 'PT-200 pressure transmitter', value: '12 × $184.00' },
    { term: 'VC-40 control valve', value: '4 × $392.00' },
    { term: 'Calibration kit', value: '1 × $504.00' },
  ];

  protected change(request: { value: string | undefined }) {
    this.size.set(request.value as 'sm' | 'md' | 'lg');
  }
}
