import { Component } from '@angular/core';
import { SlColorPicker } from '@slotted/angular/color-picker';

@Component({
  selector: 'app-color-picker-gamut',
  imports: [SlColorPicker],
  template: `<div slColorPicker defaultValue="oklch(0.9 0.3 150)"></div>`,
})
export class ColorPickerGamutExample {}
