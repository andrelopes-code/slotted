import { Component } from '@angular/core';
import { SlIconButton } from '@slotted/angular/button';
import { SlContainer } from '@slotted/angular/container';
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
  SlPageHeaderActions,
  SlPageHeaderHeading,
  SlPageHeaderSearch,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlTextField, SlTextFieldInput, SlTextFieldStart } from '@slotted/angular/text-field';

const CARRIERS = ['Pacific Cold Chain', 'Harbor Freight', 'Summit Logistics', 'Cascade Express'];
const ROUTES = ['Seattle to Reno', 'Portland to Boise', 'Oakland to Denver', 'Tacoma to Salt Lake'];

@Component({
  selector: 'app-page-header-elastic',
  imports: [
    SlContainer,
    SlGlyph,
    SlIcon,
    SlIconButton,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlPageHeader,
    SlPageHeaderActions,
    SlPageHeaderHeading,
    SlPageHeaderSearch,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlTextField,
    SlTextFieldInput,
    SlTextFieldStart,
  ],
  template: `
    <div>
      <header slPageHeader elastic material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Shipments</h1>
            </div>
            <div slPageHeaderActions>
              <button slIconButton aria-label="New shipment" variant="ghost">
                <svg slGlyph name="plus"></svg>
              </button>
            </div>
          </div>
          <div slPageHeaderSearch>
            <div slTextField>
              <span slTextFieldStart>
                <span slIcon><svg slGlyph name="search"></svg></span>
              </span>
              <input
                slTextFieldInput
                type="search"
                aria-label="Search shipments"
                placeholder="Search shipments"
              />
            </div>
          </div>
        </div>
      </header>
      <div slContainer>
        <ul slList aria-label="Shipments" fill="inset" inset variant="ruled">
          @for (shipment of shipments; track shipment.id) {
            <li slListItem>
              <a slListItemContent [href]="'#' + shipment.id">
                <span slListItemBody>
                  <span slListItemLabel>{{ shipment.id }}</span>
                  <span slListItemDescription>{{ shipment.carrier }} · {{ shipment.route }}</span>
                </span>
                <span slListItemEnd>{{ shipment.pallets }} pallets</span>
              </a>
            </li>
          }
        </ul>
      </div>
    </div>
  `,
})
export class PageHeaderElastic {
  readonly shipments = Array.from({ length: 40 }, (_, index) => ({
    id: `SH-${88213 + index * 7}`,
    carrier: CARRIERS[index % CARRIERS.length],
    route: ROUTES[index % ROUTES.length],
    pallets: 4 + ((index * 5) % 19),
  }));
}
