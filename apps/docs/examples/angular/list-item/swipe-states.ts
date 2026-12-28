import { Component } from '@angular/core';
import { SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemActions,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemLabel,
  SlListItemSwipe,
  SlListItemSwipeAction,
} from '@slotted/angular/list-item';
import { SlMenu, SlMenuItem, SlMenuTrigger } from '@slotted/angular/menu';

interface Report {
  name: string;
  note: string;
  current?: 'page';
  disabled?: boolean;
  loading?: boolean;
  selected?: boolean;
  shared?: boolean;
}

const REPORTS: Report[] = [
  { name: 'Stock by aisle', note: 'Updated at 09:40' },
  { name: 'Orders of the week', note: 'Selected', selected: true },
  { name: 'Carrier costs', note: 'The one on screen', current: 'page' },
  { name: 'Returns', note: 'Shared, so it cannot be deleted', shared: true },
  { name: 'Margins', note: 'Exporting', loading: true },
  { name: 'Payroll', note: 'No access', disabled: true },
];

@Component({
  selector: 'app-list-item-swipe-states',
  imports: [
    SlGlyph,
    SlIconButton,
    SlList,
    SlListItem,
    SlListItemActions,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemLabel,
    SlListItemSwipe,
    SlListItemSwipeAction,
    SlMenu,
    SlMenuItem,
    SlMenuTrigger,
  ],
  template: `
    <ul slList aria-label="Reports" size="lg" variant="ruled">
      @for (report of reports; track report.name) {
        <li
          slListItem
          truncate
          [current]="report.current ?? false"
          [disabled]="report.disabled"
          [loading]="report.loading"
          [selected]="report.selected"
        >
          <button slListItemContent type="button">
            <span slListItemBody>
              <span slListItemLabel>{{ report.name }}</span>
              <span slListItemDescription>{{ report.note }}</span>
            </span>
          </button>

          <div slListItemActions>
            <button
              slIconButton
              size="sm"
              type="button"
              variant="ghost"
              [attr.aria-label]="'Actions for ' + report.name"
              [disabled]="report.disabled || report.loading"
              [slMenuTriggerFor]="actions"
            >
              <svg slGlyph name="ellipsis"></svg>
            </button>
            <sl-menu #actions align="end">
              <button slMenuItem>Copy</button>
              <button slMenuItem tone="danger" [disabled]="report.shared">Delete</button>
            </sl-menu>
          </div>

          <div slListItemSwipe>
            <button slListItemSwipeAction>
              <svg slGlyph name="copy"></svg>
              Copy
            </button>
            <button slListItemSwipeAction tone="danger" [disabled]="report.shared">
              <svg slGlyph name="trash"></svg>
              Delete
            </button>
          </div>
        </li>
      }
    </ul>
  `,
})
export class ListItemSwipeStates {
  protected readonly reports = REPORTS;
}
