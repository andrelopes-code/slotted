import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlColorField } from '@slotted/angular/color-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-color-picker-open',
  imports: [SlButton, SlColorField, SlField, SlFieldLabel, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Highlight color</label>
        <div slColorField defaultValue="#7C3AED" [(open)]="open"></div>
      </div>
      <div slInline align="center" [gap]="3">
        <button slButton tone="secondary" variant="outline" (click)="open.set(true)">
          Open the panel
        </button>
        <span slText size="sm" tone="muted">The panel is {{ open() ? 'open' : 'closed' }}.</span>
      </div>
    </div>
  `,
})
export class ColorPickerOpenExample {
  protected readonly open = signal(false);
}
