import { Component, computed, signal } from '@angular/core';
import {
  SlDetailPanel,
  SlDetailPanelBody,
  SlDetailPanelMessage,
  SlDetailPanelSection,
} from '@slotted/angular/detail-panel';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import {
  SlResultState,
  SlResultStateContent,
  SlResultStateDescription,
  SlResultStateTitle,
} from '@slotted/angular/result-state';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const MESSAGES = {
  'not-found': {
    title: 'This order no longer exists',
    description: 'SO-2026-01900 was deleted on March 14, 2026.',
  },
  error: {
    title: 'The order could not be loaded',
    description: 'The orders service did not answer. Try again in a moment.',
  },
};

@Component({
  selector: 'app-detail-panel-status',
  imports: [
    SlDetailPanel,
    SlDetailPanelBody,
    SlDetailPanelMessage,
    SlDetailPanelSection,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlResultState,
    SlResultStateContent,
    SlResultStateDescription,
    SlResultStateTitle,
    SlSegment,
    SlSegmentedControl,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="5">
      <div
        slSegmentedControl
        aria-label="Record status"
        [value]="status()"
        (valueChange)="change($event)"
      >
        <label slSegment value="ready">Ready</label>
        <label slSegment value="not-found">Not found</label>
        <label slSegment value="error">Error</label>
      </div>
      <article slDetailPanel recordKey="SO-2026-01900" [status]="status()">
        <header slPageHeader>
          <div slPageHeaderTitleArea>
            <div slPageHeaderTitleRow>
              <div slPageHeaderTitle>
                <h1 slPageHeaderHeading>Sales order SO-2026-01900</h1>
                <p slPageHeaderSubheading>Meridian Controls Group</p>
              </div>
            </div>
          </div>
        </header>
        <div slDetailPanelBody>
          <div slDetailPanelMessage>
            <section slResultState [status]="failure()">
              <div slResultStateContent>
                <div slResultStateTitle>{{ message().title }}</div>
                <p slResultStateDescription>{{ message().description }}</p>
              </div>
            </section>
          </div>
          <ng-template slDetailPanelSection name="lines" label="Lines">
            <p slText size="sm">Three lines, $4,280.00 in total.</p>
          </ng-template>
        </div>
      </article>
    </div>
  `,
})
export class DetailPanelStatusExample {
  protected readonly status = signal<'ready' | 'not-found' | 'error'>('not-found');
  protected readonly failure = computed(() => (this.status() === 'error' ? 'error' : 'not-found'));
  protected readonly message = computed(() => MESSAGES[this.failure()]);

  protected change(request: { value: string | undefined }) {
    this.status.set(request.value as 'ready' | 'not-found' | 'error');
  }
}
