import { Component, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';

const CARRIERS = [
  { name: 'UPS Ground', note: 'Pickup at 16:30', parcels: '18 parcels' },
  { name: 'FedEx Express', note: 'Pickup at 17:00', parcels: '7 parcels' },
  { name: 'DHL Freight', note: 'Pickup tomorrow', parcels: '2 pallets' },
];

@Component({
  selector: 'app-fab-loading',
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
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
  ],
  template: `
    <div>
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Pickups</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Pickups" fill="inset" inset variant="ruled">
          @for (entry of carriers; track entry.name) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ entry.name }}</span>
                  <span slListItemDescription>{{ entry.note }}</span>
                </div>
                <div slListItemEnd>{{ entry.parcels }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab>
        <button slFabButton [loading]="loading()" (click)="refresh()">
          <span slFabIcon>
            <span slIcon><svg slGlyph name="rotate-cw"></svg></span>
          </span>
          <span slFabLabel>Refresh</span>
        </button>
      </div>
    </div>
  `,
})
export class FabLoading {
  readonly carriers = CARRIERS;
  readonly loading = signal(false);

  refresh() {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2400);
  }
}
