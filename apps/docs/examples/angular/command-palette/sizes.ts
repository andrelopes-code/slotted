import { Component } from '@angular/core';
import { SlCommandPalette } from '@slotted/angular/command-palette';
import type { CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-command-palette-sizes',
  imports: [SlCommandPalette, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      @for (size of sizes; track size) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">size {{ size }}</p>
          <sl-command-palette presentation="inline" hideFooter [items]="items" [size]="size" />
        </div>
      }
    </div>
  `,
})
export class CommandPaletteSizesExample {
  readonly sizes = ['sm', 'md', 'lg'] as const;

  readonly items: CommandPaletteItem[] = [
    { id: 'orders', label: 'Orders', description: 'Open and fulfilled orders' },
    { id: 'inventory', label: 'Inventory', description: 'Stock levels by warehouse' },
    { id: 'shipments', label: 'Shipments', meta: 'Page' },
  ];
}
