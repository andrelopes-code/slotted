import { Component } from '@angular/core';
import { SlHighlight } from '@slotted/angular/highlight';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemLabel,
} from '@slotted/angular/list-item';

@Component({
  selector: 'app-highlight-states',
  imports: [SlHighlight, SlList, SlListItem, SlListItemBody, SlListItemContent, SlListItemLabel],
  template: `
    <ul slList aria-label="Suppliers matching berr" variant="ruled">
      <li slListItem>
        <div slListItemContent>
          <span slListItemBody>
            <span slListItemLabel>
              <span slHighlight query="berr" text="Blueberry Foods"></span>
            </span>
          </span>
        </div>
      </li>
      <li slListItem>
        <div slListItemContent>
          <span slListItemBody>
            <span slListItemLabel>
              <span slHighlight disabled query="berr" text="Cloudberry Logistics"></span>
            </span>
          </span>
        </div>
      </li>
      <li slListItem disabled>
        <div slListItemContent>
          <span slListItemBody>
            <span slListItemLabel>
              <span slHighlight query="berr" text="Gooseberry Transport"></span>
            </span>
          </span>
        </div>
      </li>
    </ul>
  `,
})
export class HighlightStates {}
