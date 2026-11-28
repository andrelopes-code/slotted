import { Component } from '@angular/core';
import { SlColorField } from '@slotted/angular/color-picker';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-color-picker-field-states',
  imports: [SlColorField, SlField, SlFieldDescription, SlFieldError, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField invalid required>
        <label slFieldLabel>Brand color</label>
        <div slColorField defaultValue="#DC2626"></div>
        <span slFieldError>The brand color must reach AA contrast on white.</span>
      </div>
      <div slField readOnly>
        <label slFieldLabel>Invoice accent</label>
        <div slColorField defaultValue="#0F172A"></div>
        <span slFieldDescription>Set by the finance template.</span>
      </div>
      <div slField disabled>
        <label slFieldLabel>Warehouse label</label>
        <div slColorField defaultValue="#16A34A"></div>
        <span slFieldDescription>Only a warehouse manager can change it.</span>
      </div>
    </div>
  `,
})
export class ColorPickerFieldStatesExample {}
