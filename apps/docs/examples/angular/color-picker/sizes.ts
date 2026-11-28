import { Component } from '@angular/core';
import { SlColorField } from '@slotted/angular/color-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-color-picker-sizes',
  imports: [SlColorField, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Chart line (sm)</label>
        <div slColorField defaultValue="#2563EB" size="sm"></div>
      </div>
      <div slField>
        <label slFieldLabel>Chart bar (md)</label>
        <div slColorField defaultValue="#16A34A" size="md"></div>
      </div>
      <div slField>
        <label slFieldLabel>Chart area (lg)</label>
        <div slColorField defaultValue="#F59E0B" size="lg"></div>
      </div>
      <div slField>
        <label slFieldLabel>Chart grid (subtle)</label>
        <div slColorField defaultValue="#94A3B8" variant="subtle"></div>
      </div>
    </div>
  `,
})
export class ColorPickerSizesExample {}
