import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import {
  SlBreadcrumb,
  SlBreadcrumbItem,
  SlBreadcrumbLink,
  SlBreadcrumbList,
  SlBreadcrumbPage,
} from '@slotted/angular/breadcrumb';
import { SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlMenu, SlMenuItem, SlMenuTrigger } from '@slotted/angular/menu';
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
  SlPageHeaderNotice,
  SlPageHeaderPin,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
  SlPageHeaderToggle,
  SlPageHeaderVisual,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';
import { SlTag, SlTagBody } from '@slotted/angular/tag';

@Component({
  selector: 'app-page-header-narrow',
  imports: [
    SlAvatar,
    SlBreadcrumb,
    SlBreadcrumbItem,
    SlBreadcrumbLink,
    SlBreadcrumbList,
    SlBreadcrumbPage,
    SlGlyph,
    SlIconButton,
    SlMenu,
    SlMenuItem,
    SlMenuTrigger,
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
    SlPageHeaderNotice,
    SlPageHeaderPin,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlPageHeaderToggle,
    SlPageHeaderVisual,
    SlStack,
    SlTag,
    SlTagBody,
  ],
  template: `
    <div slStack [gap]="8">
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
              <p slPageHeaderSubheading>Pacific Cold Chain · Seattle to Reno</p>
            </div>
            <div slPageHeaderActions>
              <button
                slIconButton
                aria-label="Shipment actions"
                variant="ghost"
                [slMenuTriggerFor]="shipment"
              >
                <svg slGlyph name="ellipsis"></svg>
              </button>
              <sl-menu #shipment>
                @for (action of actions; track action) {
                  <button slMenuItem>{{ action }}</button>
                }
              </sl-menu>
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
          <button slPageHeaderNotice type="button" tone="danger" value="06:40">
            Held at the Portland cross-dock since
          </button>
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

      <!-- The extreme content: one line each, no marks, no action on a line of its own. -->
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderVisual>
              <span slAvatar name="Northwind Freight" size="md"></span>
            </div>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>
                Carrier invoice INV-2026-118734 for the Pacific Northwest region
              </h1>
              <div slPageHeaderMarks>
                <span slTag size="sm"><span slTagBody>Freight</span></span>
                <span slTag size="sm"><span slTagBody>Q4</span></span>
                <span slTag size="sm" tone="warning"><span slTagBody>Under review</span></span>
              </div>
              <p slPageHeaderSubheading>
                Northwind Freight LLC · Net 45 · Tacoma, Portland and Boise fleets
              </p>
            </div>
            <div slPageHeaderActions>
              <button
                slIconButton
                aria-label="Invoice actions"
                variant="ghost"
                [slMenuTriggerFor]="invoice"
              >
                <svg slGlyph name="ellipsis"></svg>
              </button>
              <sl-menu #invoice>
                @for (action of actions; track action) {
                  <button slMenuItem>{{ action }}</button>
                }
              </sl-menu>
            </div>
          </div>
          <button slPageHeaderNotice type="button" value="$12,480.00">Difference to resolve</button>
        </div>
      </header>
    </div>
  `,
})
export class PageHeaderNarrow {
  /** Every labelled action of the record, behind one icon on a narrow header. */
  readonly actions = ['Track', 'Reschedule', 'Notify carrier'];
}
