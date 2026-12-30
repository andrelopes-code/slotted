import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlDetailPanel,
  SlDetailPanelBody,
  SlDetailPanelSection,
  SlDetailPanelTabs,
} from '@slotted/angular/detail-panel';
import { SlInline } from '@slotted/angular/inline';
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
import { SlTag, SlTagBody } from '@slotted/angular/tag';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-detail-panel-sections',
  imports: [
    SlButton,
    SlDetailPanel,
    SlDetailPanelBody,
    SlDetailPanelSection,
    SlDetailPanelTabs,
    SlInline,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderMarks,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlStack,
    SlTag,
    SlTagBody,
    SlText,
  ],
  template: `
    <div slStack [gap]="5">
      <article
        slDetailPanel
        layout="tabs"
        recordKey="SO-2026-01842"
        #panel="slDetailPanel"
        [section]="section()"
        (sectionChangeRequest)="request($event)"
      >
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
          <ng-template slDetailPanelSection name="lines" label="Lines">
            <p slText size="sm">Three lines, $4,280.00 in total.</p>
          </ng-template>
          <ng-template slDetailPanelSection name="payments" label="Payments">
            <p slText size="sm">No payment registered. $4,280.00 is due on April 11, 2026.</p>
          </ng-template>
          <ng-template slDetailPanelSection name="history" label="History">
            <p slText size="sm">Created by Marta Silva on March 12, 2026.</p>
          </ng-template>
        </div>
      </article>
      <div slInline [gap]="3">
        <button slButton variant="outline" (click)="panel.scrollToSection('payments')">
          Show payments
        </button>
        <span slText size="sm" tone="muted">{{ last() }}</span>
      </div>
    </div>
  `,
})
export class DetailPanelSectionsExample {
  protected readonly section = signal<string | undefined>('lines');
  protected readonly last = signal('No request yet.');

  protected request(request: { value: string | undefined; reason: string; cancel(): void }) {
    const refused = request.reason === 'keyboard' && request.value === 'history';
    this.last.set(
      `${request.value ?? 'none'} requested by ${request.reason}${refused ? ', refused' : ''}.`,
    );
    if (refused) request.cancel();
    else this.section.set(request.value);
  }
}
