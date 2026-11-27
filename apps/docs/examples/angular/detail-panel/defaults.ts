import { Component } from '@angular/core';
import {
  SlDetailPanel,
  SlDetailPanelAside,
  SlDetailPanelBody,
  SlDetailPanelSection,
  SlDetailPanelTabs,
  provideDetailPanelDefaults,
} from '@slotted/angular/detail-panel';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-detail-panel-defaults',
  imports: [
    SlDetailPanel,
    SlDetailPanelAside,
    SlDetailPanelBody,
    SlDetailPanelSection,
    SlDetailPanelTabs,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlStack,
    SlText,
  ],
  providers: [provideDetailPanelDefaults({ aside: 'start', layout: 'tabs', size: 'sm' })],
  template: `
    <div slStack [gap]="6">
      <article slDetailPanel recordKey="SO-2026-01842">
        <header slPageHeader>
          <div slPageHeaderTitleArea>
            <div slPageHeaderTitleRow>
              <div slPageHeaderTitle>
                <h1 slPageHeaderHeading>Sales order SO-2026-01842</h1>
                <p slPageHeaderSubheading>Meridian Controls Group</p>
              </div>
            </div>
          </div>
          <div slDetailPanelTabs label="Order sections"></div>
        </header>
        <div slDetailPanelBody>
          <ng-template slDetailPanelSection name="lines" label="Lines">
            <p slText size="sm">Three lines.</p>
          </ng-template>
          <ng-template slDetailPanelSection name="payments" label="Payments">
            <p slText size="sm">No payment registered.</p>
          </ng-template>
          <aside slDetailPanelAside><p slText size="sm">Total $4,280.00, net 30.</p></aside>
        </div>
      </article>
      <article slDetailPanel aside="end" layout="stacked" recordKey="SO-2026-01851">
        <header slPageHeader>
          <div slPageHeaderTitleArea>
            <div slPageHeaderTitleRow>
              <div slPageHeaderTitle>
                <h1 slPageHeaderHeading>Sales order SO-2026-01851</h1>
                <p slPageHeaderSubheading>Kestrel Freight</p>
              </div>
            </div>
          </div>
          <div slDetailPanelTabs label="Order sections"></div>
        </header>
        <div slDetailPanelBody>
          <ng-template slDetailPanelSection name="lines" label="Lines">
            <p slText size="sm">Five lines.</p>
          </ng-template>
          <ng-template slDetailPanelSection name="payments" label="Payments">
            <p slText size="sm">Paid in full on March 20, 2026.</p>
          </ng-template>
          <aside slDetailPanelAside><p slText size="sm">Total $7,315.50, net 45.</p></aside>
        </div>
      </article>
    </div>
  `,
})
export class DetailPanelDefaultsExample {}
