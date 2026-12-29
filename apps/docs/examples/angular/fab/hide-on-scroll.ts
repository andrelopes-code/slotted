import { Component, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemActions,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemLabel,
} from '@slotted/angular/list-item';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlSwitch } from '@slotted/angular/switch';

const PRODUCTS = ['Oat milk', 'Cold brew', 'Paper cups', 'Raw sugar', 'Filter 02', 'Cocoa nibs'];

const ALERTS = Array.from({ length: 30 }, (_, index) => ({
  id: `SKU-${3100 + index * 7}`,
  product: PRODUCTS[index % PRODUCTS.length]!,
  below: 12 + ((index * 5) % 40),
}));

@Component({
  selector: 'app-fab-hide-on-scroll',
  imports: [
    SlContainer,
    SlFab,
    SlFabButton,
    SlFabIcon,
    SlFabLabel,
    SlGlyph,
    SlIcon,
    SlList,
    SlListItem,
    SlListItemActions,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemLabel,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlSwitch,
  ],
  template: `
    <div style="padding-block-end: var(--slotted-fab-clearance)">
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Stock alerts</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Stock alerts" fill="inset" inset variant="ruled">
          @for (alert of alerts; track alert.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ alert.product }}</span>
                  <span slListItemDescription>{{ alert.id }}, below {{ alert.below }} units</span>
                </div>
              </div>
              <div slListItemActions>
                <span
                  slSwitch
                  [aria-label]="'Alert for ' + alert.product + ', ' + alert.id"
                  [checked]="!muted().includes(alert.id)"
                  (checkedChange)="change(alert.id, $event.value)"
                ></span>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab hideOnScroll>
        <button slFabButton>
          <span slFabIcon>
            <span slIcon><svg slGlyph name="plus"></svg></span>
          </span>
          <span slFabLabel>New alert</span>
        </button>
      </div>
    </div>
  `,
})
export class FabHideOnScroll {
  readonly alerts = ALERTS;
  readonly muted = signal(['SKU-3114']);

  change(id: string, on: boolean) {
    this.muted.update((muted) => (on ? muted.filter((entry) => entry !== id) : [...muted, id]));
  }
}
