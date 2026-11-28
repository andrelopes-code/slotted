import { Component, signal } from '@angular/core';
import { SlCommandPalette } from '@slotted/angular/command-palette';
import type { CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-command-palette-recent',
  imports: [SlCommandPalette, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <sl-command-palette
        presentation="inline"
        hideFooter
        [items]="items"
        [(recent)]="recent"
        [recentLimit]="3"
      />

      <p slText size="sm" tone="muted">Kept by the product: {{ recent().join(', ') }}</p>
    </div>
  `,
})
export class CommandPaletteRecentExample {
  readonly recent = signal<readonly string[]>(['export-invoices', 'create-order']);

  readonly items: CommandPaletteItem[] = [
    { id: 'create-order', label: 'Create order' },
    { id: 'export-invoices', label: 'Export invoices' },
    { id: 'reorder', label: 'Reorder low-stock products' },
    { id: 'print-labels', label: 'Print shipping labels' },
    { id: 'close-day', label: 'Close the day' },
  ];
}
