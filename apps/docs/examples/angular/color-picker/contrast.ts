import { Component } from '@angular/core';
import { SlColorPicker } from '@slotted/angular/color-picker';

@Component({
  selector: 'app-color-picker-contrast',
  imports: [SlColorPicker],
  template: `<div slColorPicker contrastWith="#FFFFFF" defaultValue="#64748B"></div>`,
})
export class ColorPickerContrastExample {}
