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
  selector: 'app-detail-panel-aside',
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
        aria-label="Aside position"
        [value]="side()"
        (valueChange)="change($event)"
      >
        <label slSegment value="end">End</label>
        <label slSegment value="start">Start</label>
        <label slSegment value="none">None</label>
      </div>
      <article slDetailPanel [aside]="side()" recordKey="SO-2026-01842">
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
          @if (side() !== 'none') {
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
          }
        </div>
      </article>
    </div>
  `,
})
export class DetailPanelAsideExample {
  protected readonly side = signal<'end' | 'start' | 'none'>('end');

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
    this.side.set(request.value as 'end' | 'start' | 'none');
  }
}
