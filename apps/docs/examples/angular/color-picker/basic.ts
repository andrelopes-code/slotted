import { Component } from '@angular/core';
import { SlColorPicker } from '@slotted/angular/color-picker';

@Component({
  selector: 'app-color-picker-basic',
  imports: [SlColorPicker],
  template: `<div slColorPicker defaultValue="#2563EB"></div>`,
})
export class ColorPickerBasicExample {}
