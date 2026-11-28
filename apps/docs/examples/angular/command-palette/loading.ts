import { Component } from '@angular/core';
import { SlCommandPalette } from '@slotted/angular/command-palette';
import type { CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-command-palette-loading',
  imports: [SlCommandPalette, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Nothing to show yet</p>
        <sl-command-palette
          presentation="inline"
          query="carrier"
          hideFooter
          loading
          [items]="none"
        />
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Refreshing the rows on screen</p>
        <sl-command-palette presentation="inline" hideFooter loading [items]="carriers" />
      </div>
    </div>
  `,
})
export class CommandPaletteLoadingExample {
  readonly none: CommandPaletteItem[] = [];

  readonly carriers: CommandPaletteItem[] = [
    { id: 'speedy', label: 'Speedy Express', description: 'Seattle to Portland' },
    { id: 'united', label: 'United Package', description: 'Domestic ground' },
    { id: 'federal', label: 'Federal Shipping', description: 'Overnight air' },
  ];
}
