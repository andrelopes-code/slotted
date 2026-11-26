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
  SlPageHeaderProgress,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
  SlPageHeaderToggle,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-page-header-loading',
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
    SlPageHeaderProgress,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlPageHeaderToggle,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <header slPageHeader [loading]="loading()">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Purchase order PO-2026-004521</h1>
              <p slPageHeaderSubheading>Aurora Logistics LLC</p>
            </div>
          </div>
        </div>
        <div slPageHeaderArea>
          <div slPageHeaderContent>
            <p slPageHeaderDescription>
              Replenishment of 22.5-inch radial tires for the Tacoma fleet. Delivery is expected on
              September 24, 2026.
            </p>
          </div>
        </div>
        <div slPageHeaderControls>
          <button slPageHeaderToggle></button>
          <button slPageHeaderPin></button>
        </div>
        <div slPageHeaderProgress [loading]="refreshing()"></div>
      </header>
      <div slInline [gap]="2">
        <button slButton variant="outline" [disabled]="loading()" (click)="load()">
          Load the order
        </button>
        <button slButton variant="outline" [disabled]="refreshing()" (click)="refresh()">
          Refresh the order
        </button>
      </div>
    </div>
  `,
})
export class PageHeaderLoading {
  protected readonly loading = signal(false);
  protected readonly refreshing = signal(false);

  protected load() {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2500);
  }

  protected refresh() {
    this.refreshing.set(true);
    setTimeout(() => this.refreshing.set(false), 2500);
  }
}
