import { Component, signal } from '@angular/core';
import { SlCommandPalette } from '@slotted/angular/command-palette';
import type { CommandGroup, CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-command-palette-rows',
  imports: [SlCommandPalette, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <sl-command-palette presentation="inline" hideFooter [groups]="groups" [items]="items" />

      <p slText size="sm" tone="muted">Last action: {{ last() }}</p>
    </div>
  `,
})
export class CommandPaletteRowsExample {
  readonly last = signal('None yet');

  readonly groups: CommandGroup[] = [
    { id: 'pages', label: 'Pages' },
    { id: 'actions', label: 'Actions' },
  ];

  readonly items: CommandPaletteItem[] = [
    { id: 'billing', label: 'Billing', href: '#billing', meta: 'Page', group: 'pages' },
    { id: 'carriers', label: 'Carriers', href: '#carriers', meta: 'Page', group: 'pages' },
    {
      id: 'invoice',
      label: 'Download last invoice',
      description: 'PDF, one page',
      group: 'actions',
      shortcut: 'mod+shift+i',
      onSelect: () => this.last.set('Invoice downloaded'),
    },
    {
      id: 'close-year',
      label: 'Close the fiscal year',
      description: 'Requires the finance role',
      disabled: true,
      group: 'actions',
    },
  ];
}
