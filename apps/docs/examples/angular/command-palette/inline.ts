import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCommandPalette } from '@slotted/angular/command-palette';
import type { CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlInline } from '@slotted/angular/inline';
import {
  SlPopover,
  SlPopoverContent,
  SlPopoverLayer,
  SlPopoverTrigger,
} from '@slotted/angular/popover';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-command-palette-inline',
  imports: [
    SlButton,
    SlCommandPalette,
    SlInline,
    SlPopover,
    SlPopoverContent,
    SlPopoverLayer,
    SlPopoverTrigger,
    SlText,
  ],
  template: `
    <div slInline align="center" [gap]="3">
      <ng-container slPopover>
        <button slButton tone="secondary" variant="outline" slPopoverTrigger>Assign to…</button>
        <ng-template slPopoverLayer>
          <div slPopoverContent>
            <sl-command-palette
              presentation="inline"
              hideFooter
              [items]="people"
              [messages]="{ placeholder: 'Search people…' }"
              (select)="assignee.set($event.item.label)"
            />
          </div>
        </ng-template>
      </ng-container>

      <p slText size="sm" tone="muted">Assigned to: {{ assignee() }}</p>
    </div>
  `,
})
export class CommandPaletteInlineExample {
  readonly assignee = signal('Nobody');

  readonly people: CommandPaletteItem[] = [
    { id: 'nancy', label: 'Nancy Davolio', description: 'Sales Representative' },
    { id: 'andrew', label: 'Andrew Fuller', description: 'Vice President, Sales' },
    { id: 'janet', label: 'Janet Leverling', description: 'Sales Representative' },
    { id: 'margaret', label: 'Margaret Peacock', description: 'Sales Representative' },
  ];
}
