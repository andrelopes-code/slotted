import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import {
  SlPageHeader,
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
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-header-controlled',
  imports: [
    SlButton,
    SlInline,
    SlPageHeader,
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
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <header
        slPageHeader
        [(expanded)]="expanded"
        [(pinned)]="pinned"
        (expandedChangeRequest)="reason.set($event.reason)"
      >
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Month-end close</h1>
              <p slPageHeaderSubheading>Finance, September 2026</p>
            </div>
          </div>
        </div>
        <div slPageHeaderArea>
          <div slPageHeaderContent>
            <p slPageHeaderDescription>
              Reconciliation of 14 bank accounts, accruals for open purchase orders, and the
              intercompany balances of the three subsidiaries.
            </p>
          </div>
        </div>
        <div slPageHeaderControls>
          <button slPageHeaderToggle></button>
          <button slPageHeaderPin></button>
        </div>
      </header>
      <div slInline [gap]="2">
        <button slButton variant="outline" (click)="expanded.set(!expanded())">
          {{ expanded() ? 'Fold the area' : 'Open the area' }}
        </button>
        <button slButton variant="outline" (click)="pinned.set(!pinned())">
          {{ pinned() ? 'Release the pin' : 'Hold the header' }}
        </button>
      </div>
      <p slText size="sm" tone="muted">
        Expanded: {{ expanded() }} · pinned: {{ pinned() }} · last request from the header:
        {{ reason() }}
      </p>
    </div>
  `,
})
export class PageHeaderControlled {
  protected readonly expanded = signal(true);
  protected readonly pinned = signal(false);
  protected readonly reason = signal('none yet');
}
