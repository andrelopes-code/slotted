import { Component } from '@angular/core';
import {
  provideColorPickerDefaults,
  SlColorField,
  SlColorPicker,
} from '@slotted/angular/color-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-color-picker-defaults',
  imports: [SlColorField, SlColorPicker, SlField, SlFieldLabel, SlStack],
  providers: [
    provideColorPickerDefaults({
      format: 'hsl',
      presets: ['#0F172A', '#DC2626', '#16A34A', '#2563EB'],
    }),
  ],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Report cover</label>
        <div slColorField defaultValue="#2563EB"></div>
      </div>
      <div slColorPicker defaultValue="#16A34A"></div>
    </div>
  `,
})
export class ColorPickerDefaultsExample {}
