import { Component } from '@angular/core';
import { SlCommandPalette, SlCommandPaletteEmpty } from '@slotted/angular/command-palette';
import type { CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-command-palette-empty',
  imports: [SlCommandPalette, SlCommandPaletteEmpty, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">The empty message</p>
        <sl-command-palette presentation="inline" query="pallet jack" hideFooter [items]="items" />
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">The empty template</p>
        <sl-command-palette presentation="inline" query="pallet jack" hideFooter [items]="items">
          <ng-template slCommandPaletteEmpty>
            <span>No command matches. Try a section name.</span>
          </ng-template>
        </sl-command-palette>
      </div>
    </div>
  `,
})
export class CommandPaletteEmptyExample {
  readonly items: CommandPaletteItem[] = [
    { id: 'orders', label: 'Orders' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'shipments', label: 'Shipments' },
  ];
}
