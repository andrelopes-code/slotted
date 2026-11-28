import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlButton } from '@slotted/angular/button';
import {
  SlCommandPalette,
  SlCommandPaletteItem,
  SlCommandPaletteTrigger,
} from '@slotted/angular/command-palette';
import type { CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlHighlight } from '@slotted/angular/highlight';
import { SlKbd } from '@slotted/angular/kbd';

@Component({
  selector: 'app-command-palette-composition',
  imports: [
    SlAvatar,
    SlButton,
    SlCommandPalette,
    SlCommandPaletteItem,
    SlCommandPaletteTrigger,
    SlHighlight,
    SlKbd,
  ],
  template: `
    <button
      slButton
      tone="secondary"
      variant="outline"
      [slCommandPaletteTrigger]="palette"
      type="button"
    >
      Search customers <kbd slKbd size="sm">/</kbd>
    </button>
    <sl-command-palette
      #palette="slCommandPalette"
      hotkey="/"
      [items]="customers"
      [messages]="{
        input: 'Search customers',
        label: 'Customers',
        placeholder: 'Search customers…',
      }"
    >
      <ng-template slCommandPaletteItem let-item let-query="query">
        <span data-part="icon"><span slAvatar [name]="item.label" size="xs"></span></span>
        <span data-part="label"><span slHighlight [text]="item.label" [query]="query"></span></span>
        @if (item.description) {
          <span data-part="description">{{ item.description }}</span>
        }
      </ng-template>
    </sl-command-palette>
  `,
})
export class CommandPaletteCompositionExample {
  readonly customers: CommandPaletteItem[] = [
    { id: 'alfreds', label: 'Alfreds Futterkiste', description: 'Berlin' },
    { id: 'ana', label: 'Ana Trujillo Emparedados', description: 'Mexico City' },
    { id: 'antonio', label: 'Antonio Moreno Taquería', description: 'Mexico City' },
    { id: 'horn', label: 'Around the Horn', description: 'London' },
    { id: 'berglunds', label: 'Berglunds snabbköp', description: 'Luleå' },
  ];
}
