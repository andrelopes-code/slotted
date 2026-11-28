import { Component } from '@angular/core';
import { SlColorPicker } from '@slotted/angular/color-picker';
import { SlInline } from '@slotted/angular/inline';

@Component({
  selector: 'app-color-picker-states',
  imports: [SlColorPicker, SlInline],
  template: `
    <div slInline [gap]="5">
      <div slColorPicker defaultValue="#64748B" disabled></div>
      <div slColorPicker defaultValue="#0D9488" readOnly></div>
      <div slColorPicker defaultValue="#DC2626" invalid></div>
    </div>
  `,
})
export class ColorPickerStatesExample {}
