import { Component, signal } from '@angular/core';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlSkeleton, SlSkeletonRegion } from '@slotted/angular/skeleton';
import { SlStack } from '@slotted/angular/stack';
import { SlSwitch } from '@slotted/angular/switch';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-loading',
  imports: [
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlHeading,
    SlPage,
    SlPageBody,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlSkeleton,
    SlSkeletonRegion,
    SlStack,
    SlSwitch,
    SlText,
  ],
  template: `<div slPage landmark="none" [loading]="loading()">
    <header slPageHeader>
      <div slPageHeaderTitleArea>
        <div slPageHeaderTitleRow>
          <div slPageHeaderTitle><h1 slPageHeaderHeading>Purchase order PO-2026-004521</h1></div>
        </div>
      </div>
    </header>
    <div slPageBody>
      <div slCard>
        <div slCardHeader><h2 slHeading size="md">Delivery</h2></div>
        <div slCardBody>
          @if (loading()) {
            <div slSkeletonRegion [messages]="{ label: 'Loading the delivery' }">
              <div slStack [gap]="2">
                <span slSkeleton inlineSize="16rem"></span
                ><span slSkeleton inlineSize="10rem"></span>
              </div>
            </div>
          } @else {
            <p slText>Expected on September 24, 2026 at the Reno warehouse.</p>
          }
        </div>
      </div>
      <span slSwitch [checked]="loading()" (checkedChange)="loading.set($event.value)"
        >Loading</span
      >
    </div>
  </div>`,
})
export class PageLoadingExample {
  protected readonly loading = signal(true);
}
