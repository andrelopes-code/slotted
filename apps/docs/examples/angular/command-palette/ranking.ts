import { Component } from '@angular/core';
import { SlCommandPalette } from '@slotted/angular/command-palette';
import type { CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-command-palette-ranking',
  imports: [SlCommandPalette, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Default ranker</p>
        <sl-command-palette presentation="inline" query="rec" hideFooter [items]="items" />
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">rank is null: the list as it came</p>
        <sl-command-palette
          presentation="inline"
          query="rec"
          hideFooter
          [items]="items"
          [rank]="null"
        />
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">highlightMatch is false</p>
        <sl-command-palette
          presentation="inline"
          query="rec"
          hideFooter
          [highlightMatch]="false"
          [items]="items"
        />
      </div>
    </div>
  `,
})
export class CommandPaletteRankingExample {
  readonly items: CommandPaletteItem[] = [
    { id: 'deposit-report', label: 'Direct deposit report' },
    { id: 'received', label: 'Mark as received' },
    { id: 'archive', label: 'Archive order' },
    { id: 'restock', label: 'Restock warehouse', keywords: ['receiving'] },
    { id: 'reconcile', label: 'Reconcile invoices' },
    { id: 'packing-slip', label: 'Print packing slip' },
    { id: 'receive', label: 'Receive shipment' },
  ];
}
