import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlContainer } from '@slotted/angular/container';
import { SlFab, SlFabBadge, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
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
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';

const PRODUCTS = [
  { sku: 'SKU-3100', name: 'Oat milk', price: '$42.00 per case' },
  { sku: 'SKU-3107', name: 'Cold brew', price: '$58.00 per case' },
  { sku: 'SKU-3114', name: 'Paper cups', price: '$31.50 per box' },
  { sku: 'SKU-3121', name: 'Raw sugar', price: '$19.00 per bag' },
  { sku: 'SKU-3128', name: 'Filter 02', price: '$12.00 per pack' },
];

@Component({
  selector: 'app-fab-badge',
  imports: [
    SlButton,
    SlContainer,
    SlFab,
    SlFabBadge,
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
    SlVisuallyHidden,
  ],
  template: `
    <div>
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Catalog</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Catalog" fill="inset" inset variant="ruled">
          @for (product of products; track product.sku) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ product.name }}</span>
                  <span slListItemDescription>{{ product.price }}</span>
                </div>
              </div>
              <div slListItemActions>
                <button
                  slButton
                  size="sm"
                  type="button"
                  variant="outline"
                  [attr.aria-label]="'Add ' + product.name"
                  (click)="count.set(count() + 1)"
                >
                  Add
                </button>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab [extended]="false">
        <button slFabButton (click)="count.set(0)">
          <span slFabIcon>
            <span slIcon><svg slGlyph name="inbox"></svg></span>
          </span>
          <span slFabLabel>Review order</span>
          <span slFabBadge [count]="count()"><span slVisuallyHidden>items</span></span>
        </button>
      </div>
    </div>
  `,
})
export class FabBadgeExample {
  readonly products = PRODUCTS;
  readonly count = signal(3);
}
