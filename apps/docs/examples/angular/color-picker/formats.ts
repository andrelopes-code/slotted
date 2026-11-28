import { Component, signal } from '@angular/core';
import { SlColorPicker } from '@slotted/angular/color-picker';
import type { ColorFormat } from '@slotted/angular/color-picker';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-color-picker-formats',
  imports: [SlColorPicker, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div
        slColorPicker
        [format]="format()"
        [value]="value()"
        (formatChange)="format.set($event.value)"
        (valueChange)="value.set($event.value)"
      ></div>
      <p slText size="sm" tone="muted">Header background in {{ format() }}: {{ value() }}</p>
    </div>
  `,
})
export class ColorPickerFormatsExample {
  protected readonly value = signal('#2563EB');
  protected readonly format = signal<ColorFormat>('hex');
}
