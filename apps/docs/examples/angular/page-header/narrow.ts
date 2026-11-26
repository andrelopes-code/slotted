import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import {
  SlBreadcrumb,
  SlBreadcrumbItem,
  SlBreadcrumbLink,
  SlBreadcrumbList,
  SlBreadcrumbPage,
} from '@slotted/angular/breadcrumb';
import { SlButton, SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlMenuItem } from '@slotted/angular/menu';
import {
  SlPageHeader,
  SlPageHeaderActions,
  SlPageHeaderArea,
  SlPageHeaderBack,
  SlPageHeaderBreadcrumbs,
  SlPageHeaderContent,
  SlPageHeaderControls,
  SlPageHeaderDescription,
  SlPageHeaderFigure,
  SlPageHeaderHeading,
  SlPageHeaderMarks,
  SlPageHeaderNav,
  SlPageHeaderNavigation,
  SlPageHeaderPin,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
  SlPageHeaderToggle,
  SlPageHeaderVisual,
} from '@slotted/angular/page-header';
import { SlTag, SlTagBody } from '@slotted/angular/tag';
import { SlToolbar, SlToolbarItem, SlToolbarOverflow } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-page-header-narrow',
  imports: [
    SlAvatar,
    SlBreadcrumb,
    SlBreadcrumbItem,
    SlBreadcrumbLink,
    SlBreadcrumbList,
    SlBreadcrumbPage,
    SlButton,
    SlGlyph,
    SlIconButton,
    SlMenuItem,
    SlPageHeader,
    SlPageHeaderActions,
    SlPageHeaderArea,
    SlPageHeaderBack,
    SlPageHeaderBreadcrumbs,
    SlPageHeaderContent,
    SlPageHeaderControls,
    SlPageHeaderDescription,
    SlPageHeaderFigure,
    SlPageHeaderHeading,
    SlPageHeaderMarks,
    SlPageHeaderNav,
    SlPageHeaderNavigation,
    SlPageHeaderPin,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlPageHeaderToggle,
    SlPageHeaderVisual,
    SlTag,
    SlTagBody,
    SlToolbar,
    SlToolbarItem,
    SlToolbarOverflow,
  ],
  template: `
    <header slPageHeader>
      <div slPageHeaderTitleArea>
        <div slPageHeaderNav>
          <a slPageHeaderBack href="#">Shipments</a>
          <div slPageHeaderBreadcrumbs>
            <nav slBreadcrumb>
              <ol slBreadcrumbList>
                <li slBreadcrumbItem><a slBreadcrumbLink href="#">Logistics</a></li>
                <li slBreadcrumbItem><a slBreadcrumbLink href="#">Shipments</a></li>
                <li slBreadcrumbItem><span slBreadcrumbPage>SH-88213</span></li>
              </ol>
            </nav>
          </div>
        </div>
        <div slPageHeaderTitleRow>
          <div slPageHeaderVisual>
            <span slAvatar name="Pacific Cold Chain" shape="square" size="lg" tone="info"></span>
          </div>
          <div slPageHeaderTitle>
            <h1 slPageHeaderHeading>Shipment SH-88213</h1>
            <div slPageHeaderMarks>
              <span slTag tone="danger"><span slTagBody>Delayed</span></span>
            </div>
            <p slPageHeaderSubheading>Pacific Cold Chain · Seattle to Reno</p>
          </div>
          <div slPageHeaderActions>
            <div slToolbar aria-label="Shipment actions" overflow="menu">
              <div slToolbarItem [slToolbarItemCounterpart]="track">
                <button slButton variant="ghost">Track</button>
              </div>
              <div slToolbarItem [slToolbarItemCounterpart]="reschedule">
                <button slButton variant="outline">Reschedule</button>
              </div>
              <div slToolbarItem>
                <button slButton tone="accent">Notify carrier</button>
              </div>
              <sl-toolbar-overflow />
            </div>
          </div>
          <div slPageHeaderNavigation>
            <button slIconButton aria-label="Previous shipment" variant="ghost">
              <svg slGlyph name="chevron-left"></svg>
            </button>
            <button slIconButton aria-label="Next shipment" variant="ghost">
              <svg slGlyph name="chevron-right"></svg>
            </button>
          </div>
        </div>
      </div>
      <div slPageHeaderArea>
        <div slPageHeaderFigure>
          <span
            slAvatar
            name="Refrigerated trailer"
            shape="square"
            size="xl"
            tone="secondary"
          ></span>
        </div>
        <div slPageHeaderContent>
          <p slPageHeaderDescription>
            Refrigerated load of 18 pallets, held at the Portland cross-dock since 06:40 for a
            carrier inspection.
          </p>
        </div>
      </div>
      <div slPageHeaderControls>
        <button slPageHeaderToggle></button>
        <button slPageHeaderPin></button>
      </div>
    </header>

    <ng-template #track><button slMenuItem>Track</button></ng-template>
    <ng-template #reschedule><button slMenuItem>Reschedule</button></ng-template>
  `,
})
export class PageHeaderNarrow {}
