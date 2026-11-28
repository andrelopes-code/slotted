import { Component, signal } from '@angular/core';
import { SlCommandPalette } from '@slotted/angular/command-palette';
import type { CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-command-palette-pages',
  imports: [SlCommandPalette, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <sl-command-palette
        presentation="inline"
        hideFooter
        [items]="items"
        [pages]="['switch-warehouse']"
        (select)="chosen.set($event.item.label)"
      />

      <p slText size="sm" tone="muted">Last choice: {{ chosen() }}</p>
    </div>
  `,
})
export class CommandPalettePagesExample {
  readonly chosen = signal('None yet');

  readonly items: CommandPaletteItem[] = [
    {
      id: 'switch-warehouse',
      label: 'Switch warehouse…',
      keywords: ['location', 'site'],
      children: [
        { id: 'seattle', label: 'Seattle', description: 'Main distribution center' },
        { id: 'rotterdam', label: 'Rotterdam', description: 'European hub' },
        { id: 'singapore', label: 'Singapore', description: 'Asia-Pacific hub' },
      ],
    },
    {
      id: 'change-status',
      label: 'Change order status…',
      children: [
        { id: 'processing', label: 'Processing' },
        { id: 'shipped', label: 'Shipped' },
        { id: 'delivered', label: 'Delivered' },
      ],
    },
    { id: 'dashboard', label: 'Open dashboard' },
  ];
}
