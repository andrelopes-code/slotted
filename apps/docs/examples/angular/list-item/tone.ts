import { Component, signal } from '@angular/core';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemLabel,
} from '@slotted/angular/list-item';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-list-item-tone',
  imports: [
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemLabel,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="3">
      <ul slList aria-label="Commands" variant="ruled">
        @for (command of commands; track command.tone) {
          <li slListItem [tone]="command.tone">
            <button slListItemContent type="button" (click)="last.set(command.label)">
              <span slListItemBody>
                <span slListItemLabel>{{ command.label }}</span>
              </span>
            </button>
          </li>
        }
      </ul>
      <span slText size="sm" tone="muted">Last command: {{ last() }}</span>
    </div>
  `,
})
export class ListItemToneExample {
  readonly commands = [
    { tone: 'secondary', label: 'Archive the 2023 price list' },
    { tone: 'accent', label: 'Publish the autumn price list' },
    { tone: 'info', label: 'Share the carrier scorecard' },
    { tone: 'success', label: 'Approve invoice INV-3081' },
    { tone: 'warning', label: 'Release the held order SO-1190' },
    { tone: 'danger', label: 'Cancel shipment SH-7712' },
  ] as const;

  readonly last = signal('None yet');
}
