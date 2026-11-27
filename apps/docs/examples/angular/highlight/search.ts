import { Component, signal } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlHighlight } from '@slotted/angular/highlight';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemLabel,
} from '@slotted/angular/list-item';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-highlight-search',
  imports: [
    SlField,
    SlFieldLabel,
    SlHighlight,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemLabel,
    SlStack,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <div slStack [gap]="3">
      <div slField>
        <label slFieldLabel>Search suppliers</label>
        <div slTextField clearable>
          <input slTextFieldInput [value]="query()" (valueChange)="query.set($event.value)" />
        </div>
      </div>
      <ul slList aria-label="Suppliers" variant="ruled">
        @for (supplier of suppliers; track supplier) {
          <li slListItem>
            <div slListItemContent>
              <span slListItemBody>
                <span slListItemLabel>
                  <span slHighlight [query]="query()" [text]="supplier"></span>
                </span>
              </span>
            </div>
          </li>
        }
      </ul>
    </div>
  `,
})
export class HighlightSearch {
  protected readonly query = signal('ber');
  protected readonly suppliers = [
    'Blueberry Foods',
    'Gooseberry Transport',
    'Cloudberry Logistics',
    'Northwind Freight',
    'Harbor Pine Trading',
    'Brightline Packaging',
  ];
}
