import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCommandPalette, SlCommandPaletteTrigger } from '@slotted/angular/command-palette';
import type { CommandPaletteItem } from '@slotted/angular/command-palette';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-command-palette-behavior',
  imports: [SlButton, SlCommandPalette, SlCommandPaletteTrigger, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div slInline align="center" [gap]="3">
        <button
          slButton
          tone="secondary"
          variant="outline"
          [slCommandPaletteTrigger]="review"
          type="button"
        >
          Review orders
        </button>
        <sl-command-palette
          #review="slCommandPalette"
          hotkey="mod+j"
          outsidePress="none"
          [autoHighlight]="false"
          [clearOnClose]="false"
          [closeOnSelect]="false"
          [highlightMatch]="false"
          [items]="items"
          [loop]="false"
          (select)="runs.set(runs() + 1)"
        />

        <button
          slButton
          tone="secondary"
          variant="outline"
          [slCommandPaletteTrigger]="archived"
          type="button"
        >
          Archived orders
        </button>
        <sl-command-palette #archived="slCommandPalette" disabled [hotkey]="null" [items]="items" />
      </div>

      <p slText size="sm" tone="muted">Commands run: {{ runs() }}</p>
    </div>
  `,
})
export class CommandPaletteBehaviorExample {
  readonly runs = signal(0);

  readonly items: CommandPaletteItem[] = [
    { id: 'approve', label: 'Approve order' },
    { id: 'hold', label: 'Hold order' },
    { id: 'cancel', label: 'Cancel order' },
    { id: 'flag', label: 'Flag for review' },
  ];
}
