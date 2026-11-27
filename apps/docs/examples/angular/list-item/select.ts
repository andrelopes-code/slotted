import { Component, signal } from '@angular/core';
import { SlCheckbox } from '@slotted/angular/checkbox';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemLabel,
  SlListItemSelect,
} from '@slotted/angular/list-item';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';

@Component({
  selector: 'app-list-item-select',
  imports: [
    SlCheckbox,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemLabel,
    SlListItemSelect,
    SlStack,
    SlText,
    SlVisuallyHidden,
  ],
  template: `
    <div slStack [gap]="3">
      <ul slList aria-label="Reports" variant="ruled">
        @for (report of reports; track report.id) {
          <li slListItem [selected]="picked().includes(report.id)">
            <div slListItemSelect>
              <span
                slCheckbox
                [checked]="picked().includes(report.id)"
                (checkedChange)="pick(report.id, $event.value)"
              >
                <span slVisuallyHidden>Select {{ report.name }}</span>
              </span>
            </div>
            <a slListItemContent [href]="'#' + report.id">
              <span slListItemBody>
                <span slListItemLabel>{{ report.name }}</span>
                <span slListItemDescription>{{ report.detail }}</span>
              </span>
            </a>
          </li>
        }
      </ul>
      <span slText size="sm" tone="muted">
        {{ picked().length }} of {{ reports.length }} reports selected
      </span>
    </div>
  `,
})
export class ListItemSelectExample {
  readonly reports = [
    { id: 'q3-freight', name: 'Q3 freight costs', detail: 'Finance, 18 pages' },
    { id: 'cycle-counts', name: 'Cycle count variances', detail: 'Operations, 6 pages' },
    { id: 'returns', name: 'Returns by reason', detail: 'Commerce, 11 pages' },
  ];

  readonly picked = signal<string[]>(['cycle-counts']);

  pick(id: string, checked: boolean) {
    this.picked.update((current) =>
      checked ? [...current, id] : current.filter((entry) => entry !== id),
    );
  }
}
