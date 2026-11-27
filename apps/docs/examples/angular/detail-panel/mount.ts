import { Component, signal } from '@angular/core';
import {
  SlDetailPanel,
  SlDetailPanelBody,
  SlDetailPanelSection,
  SlDetailPanelTabs,
} from '@slotted/angular/detail-panel';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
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
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-detail-panel-mount',
  imports: [
    SlDetailPanel,
    SlDetailPanelBody,
    SlDetailPanelSection,
    SlDetailPanelTabs,
    SlField,
    SlFieldLabel,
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
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <div slStack [gap]="5">
      <div
        slSegmentedControl
        aria-label="Mount policy"
        [value]="mount()"
        (valueChange)="change($event)"
      >
        <label slSegment value="active">Active</label>
        <label slSegment value="lazy">Lazy</label>
        <label slSegment value="eager">Eager</label>
      </div>
      <article slDetailPanel layout="tabs" [mount]="mount()" recordKey="SO-2026-01842">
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
          <div slDetailPanelTabs label="Order sections"></div>
        </header>
        <div slDetailPanelBody>
          <ng-template slDetailPanelSection name="delivery" label="Delivery">
            <div slField>
              <label slFieldLabel>Delivery note</label>
              <div slTextField>
                <input slTextFieldInput defaultValue="Leave at dock 4" />
              </div>
            </div>
          </ng-template>
          <ng-template slDetailPanelSection name="billing" label="Billing">
            <div slField>
              <label slFieldLabel>Billing note</label>
              <div slTextField>
                <input slTextFieldInput defaultValue="Send the invoice to accounts payable" />
              </div>
            </div>
          </ng-template>
        </div>
      </article>
    </div>
  `,
})
export class DetailPanelMountExample {
  protected readonly mount = signal<'active' | 'lazy' | 'eager'>('active');

  protected change(request: { value: string | undefined }) {
    this.mount.set(request.value as 'active' | 'lazy' | 'eager');
  }
}
