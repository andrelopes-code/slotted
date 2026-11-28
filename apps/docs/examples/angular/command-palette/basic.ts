import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCommandPalette, SlCommandPaletteTrigger } from '@slotted/angular/command-palette';
import type { CommandGroup, CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlInline } from '@slotted/angular/inline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-command-palette-basic',
  imports: [SlButton, SlCommandPalette, SlCommandPaletteTrigger, SlInline, SlText],
  template: `
    <div slInline align="center" [gap]="3">
      <button
        slButton
        tone="secondary"
        variant="outline"
        [slCommandPaletteTrigger]="palette"
        type="button"
      >
        Search commands
      </button>
      <sl-command-palette
        #palette="slCommandPalette"
        [groups]="groups"
        [items]="items"
        (select)="last.set($event.item.label)"
      />

      <p slText size="sm" tone="muted">Last command: {{ last() }}</p>
    </div>
  `,
})
export class CommandPaletteBasicExample {
  readonly last = signal('None yet');

  readonly groups: CommandGroup[] = [
    { id: 'go', label: 'Go to' },
    { id: 'actions', label: 'Actions' },
  ];

  readonly items: CommandPaletteItem[] = [
    { id: 'orders', label: 'Orders', description: 'Open and fulfilled orders', group: 'go' },
    { id: 'inventory', label: 'Inventory', description: 'Stock levels by warehouse', group: 'go' },
    { id: 'shipments', label: 'Shipments', group: 'go' },
    {
      id: 'create-order',
      label: 'Create order',
      keywords: ['new', 'sale'],
      group: 'actions',
      shortcut: 'mod+shift+o',
    },
    { id: 'export-invoices', label: 'Export invoices', keywords: ['csv'], group: 'actions' },
    {
      id: 'reorder',
      label: 'Reorder low-stock products',
      group: 'actions',
      shortcut: 'mod+shift+r',
    },
  ];
}
