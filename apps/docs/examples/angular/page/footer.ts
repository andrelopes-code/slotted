import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlPage, SlPageBody, SlPageFooter } from '@slotted/angular/page';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlSwitch } from '@slotted/angular/switch';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-footer',
  imports: [
    SlButton,
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlHeading,
    SlPage,
    SlPageBody,
    SlPageFooter,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlSwitch,
    SlText,
  ],
  template: `<div slPage landmark="none" [messages]="{ footer: 'Order actions' }">
    <header slPageHeader>
      <div slPageHeaderTitleArea>
        <div slPageHeaderTitleRow>
          <div slPageHeaderTitle><h1 slPageHeaderHeading>Shipping address</h1></div>
        </div>
      </div>
    </header>
    <div slPageBody>
      <div slCard>
        <div slCardHeader><h2 slHeading size="md">Warehouse dock</h2></div>
        <div slCardBody><p slText>Dock 3, 1200 Industrial Way, Reno.</p></div>
      </div>
      <span slSwitch [checked]="dirty()" (checkedChange)="dirty.set($event.value)"
        >Unsaved changes</span
      >
    </div>
    <footer slPageFooter [open]="dirty()">
      <button slButton variant="ghost" (click)="dirty.set(false)">Discard</button
      ><button slButton tone="accent" (click)="dirty.set(false)">Save changes</button>
    </footer>
  </div>`,
})
export class PageFooterExample {
  protected readonly dirty = signal(true);
}
