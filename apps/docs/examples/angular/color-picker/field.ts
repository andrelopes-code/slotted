import { Component } from '@angular/core';
import { SlColorField } from '@slotted/angular/color-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';

@Component({
  selector: 'app-color-picker-field',
  imports: [SlColorField, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Accent color</label>
      <div slColorField defaultValue="#2563EB" [presets]="brand"></div>
      <span slFieldDescription>Used for links and buttons in the Northwind storefront.</span>
    </div>
  `,
})
export class ColorPickerFieldExample {
  protected readonly brand = ['#0F172A', '#DC2626', '#16A34A', '#2563EB'];
}
