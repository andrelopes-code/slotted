import { Component, computed, signal } from '@angular/core';
import { SlIconButton } from '@slotted/angular/button';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import {
  SlDetailPanel,
  SlDetailPanelAside,
  SlDetailPanelBody,
  SlDetailPanelSection,
} from '@slotted/angular/detail-panel';
import { SlGlyph } from '@slotted/angular/icon';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderMarks,
  SlPageHeaderNavigation,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlTag, SlTagBody } from '@slotted/angular/tag';
import { SlText } from '@slotted/angular/typography';

const ORDERS = [
  {
    id: 'SO-2026-01841',
    customer: 'Harbor Street Grocers',
    status: 'Shipped',
    tone: 'success',
    total: '$1,960.00',
    owner: 'Daniel Costa',
  },
  {
    id: 'SO-2026-01842',
    customer: 'Meridian Controls Group',
    status: 'Awaiting payment',
    tone: 'warning',
    total: '$4,280.00',
    owner: 'Marta Silva',
  },
  {
    id: 'SO-2026-01843',
    customer: 'Kestrel Freight',
    status: 'Disputed',
    tone: 'danger',
    total: '$7,315.50',
    owner: 'Priya Nair',
  },
] as const;

@Component({
  selector: 'app-detail-panel-navigation',
  imports: [
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlDetailPanel,
    SlDetailPanelAside,
    SlDetailPanelBody,
    SlDetailPanelSection,
    SlGlyph,
    SlIconButton,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderMarks,
    SlPageHeaderNavigation,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlTag,
    SlTagBody,
    SlText,
  ],
  template: `
    <article slDetailPanel [recordKey]="order().id">
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Sales order {{ order().id }}</h1>
              <div slPageHeaderMarks>
                <span slTag [tone]="order().tone"
                  ><span slTagBody>{{ order().status }}</span></span
                >
              </div>
              <p slPageHeaderSubheading>{{ order().customer }}</p>
            </div>
            <div slPageHeaderNavigation>
              <button
                slIconButton
                aria-label="Previous order"
                variant="ghost"
                [disabled]="index() === 0"
                (click)="index.set(index() - 1)"
              >
                <svg slGlyph name="chevron-left"></svg>
              </button>
              <button
                slIconButton
                aria-label="Next order"
                variant="ghost"
                [disabled]="index() === orders.length - 1"
                (click)="index.set(index() + 1)"
              >
                <svg slGlyph name="chevron-right"></svg>
              </button>
            </div>
          </div>
        </div>
      </header>
      <div slDetailPanelBody>
        <aside slDetailPanelAside>
          <div slDescriptionList>
            @for (field of fields(); track field.term) {
              <div slDescriptionListItem>
                <dt slDescriptionListTerm>{{ field.term }}</dt>
                <dd slDescriptionListDescription>{{ field.value }}</dd>
              </div>
            }
          </div>
        </aside>
        <ng-template slDetailPanelSection name="payments" label="Payments">
          <p slText size="sm">{{ order().status }}. Total {{ order().total }}, net 30.</p>
        </ng-template>
      </div>
    </article>
  `,
})
export class DetailPanelNavigationExample {
  protected readonly orders = ORDERS;
  protected readonly index = signal(1);
  protected readonly order = computed(() => ORDERS[this.index()] ?? ORDERS[0]);
  protected readonly fields = computed(() => [
    { term: 'Customer', value: this.order().customer },
    { term: 'Account owner', value: this.order().owner },
    { term: 'Total', value: this.order().total },
  ]);
}
