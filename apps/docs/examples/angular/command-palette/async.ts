import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCommandPalette, SlCommandPaletteTrigger } from '@slotted/angular/command-palette';
import type { CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlInline } from '@slotted/angular/inline';
import { SlText } from '@slotted/angular/typography';

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

@Component({
  selector: 'app-command-palette-async',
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
        Run command
      </button>
      <sl-command-palette #palette="slCommandPalette" [hotkey]="null" [items]="items" />

      <p slText size="sm" tone="muted">{{ status() }}</p>
    </div>
  `,
})
export class CommandPaletteAsyncExample {
  readonly status = signal('Inventory not synced');

  readonly items: CommandPaletteItem[] = [
    {
      id: 'sync',
      label: 'Sync inventory',
      description: 'Takes two seconds',
      onSelect: () => wait(2000).then(() => this.status.set('Inventory synced')),
    },
    {
      id: 'publish',
      label: 'Publish price list',
      description: 'Rejected: no effective date',
      onSelect: () => Promise.reject(new Error('The price list has no effective date')),
    },
    { id: 'audit', label: 'Open audit log' },
  ];
}
