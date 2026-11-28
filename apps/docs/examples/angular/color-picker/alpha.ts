import { Component } from '@angular/core';
import { SlColorPicker } from '@slotted/angular/color-picker';
import { SlInline } from '@slotted/angular/inline';

@Component({
  selector: 'app-color-picker-alpha',
  imports: [SlColorPicker, SlInline],
  template: `
    <div slInline [gap]="5">
      <div slColorPicker defaultValue="rgb(22 163 74 / 60%)"></div>
      <div slColorPicker [alpha]="false" defaultValue="#16A34A"></div>
    </div>
  `,
})
export class ColorPickerAlphaExample {}
