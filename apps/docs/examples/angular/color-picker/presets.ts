import { Component, signal } from '@angular/core';
import { SlColorPicker } from '@slotted/angular/color-picker';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-color-picker-presets',
  imports: [SlColorPicker, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div
        slColorPicker
        [presets]="statusColors"
        [value]="value()"
        (valueChange)="value.set($event.value)"
      ></div>
      <p slText size="sm" tone="muted">Label color for the "Delayed" status: {{ value() }}</p>
    </div>
  `,
})
export class ColorPickerPresetsExample {
  protected readonly statusColors = [
    '#0F172A',
    '#DC2626',
    '#F59E0B',
    '#16A34A',
    '#2563EB',
    '#7C3AED',
  ];
  protected readonly value = signal('#F59E0B');
}
