import { Component } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import {
  injectFabClearance,
  SlFab,
  SlFabButton,
  SlFabIcon,
  SlFabLabel,
} from '@slotted/angular/fab';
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
import { SlText } from '@slotted/angular/typography';

const LINES = Array.from({ length: 14 }, (_, index) => ({
  id: index + 1,
  product: ['Oat milk', 'Cold brew', 'Paper cups', 'Raw sugar'][index % 4],
  quantity: `${2 + (index % 5)} cases`,
  total: `$${84 + index * 17}.00`,
}));

@Component({
  selector: 'app-fab-clearance',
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
    SlText,
  ],
  template: `
    <div [style.padding-block-end.px]="clearance()">
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Order NW-20418</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Lines" fill="inset" inset variant="ruled">
          @for (entry of lines; track entry.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ entry.product }}</span>
                  <span slListItemDescription>{{ entry.quantity }}</span>
                </div>
                <div slListItemEnd>{{ entry.total }}</div>
              </div>
            </li>
          }
        </ul>
        <p slText size="sm" style="padding-block-start: var(--slotted-space-5)" tone="muted">
          The list ends {{ clearance() }} pixels above the edge.
        </p>
      </div>

      <div slFab>
        <button slFabButton>
          <span slFabIcon>
            <span slIcon><svg slGlyph name="plus"></svg></span>
          </span>
          <span slFabLabel>Add a line</span>
        </button>
      </div>
    </div>
  `,
})
export class FabClearance {
  readonly lines = LINES;
  readonly clearance = injectFabClearance();
}
