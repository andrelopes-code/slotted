import { Component, signal } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { phoneBrMask } from '@slotted/core/mask';

@Component({
  selector: 'app-text-field-mask-value',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlStack, SlTextField, SlTextFieldInput],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Warehouse phone</label>
        <div slTextField mono>
          <input slTextFieldInput [mask]="phoneBrMask" [(value)]="raw" />
        </div>
        <span slFieldDescription>The model holds {{ raw() || 'nothing' }}.</span>
      </div>
      <div slField>
        <label slFieldLabel>Warehouse phone, as it reads</label>
        <div slTextField mono>
          <input
            slTextFieldInput
            maskValue="formatted"
            [mask]="phoneBrMask"
            [(value)]="formatted"
          />
        </div>
        <span slFieldDescription>The model holds {{ formatted() || 'nothing' }}.</span>
      </div>
    </div>
  `,
})
export class TextFieldMaskValue {
  protected readonly phoneBrMask = phoneBrMask;
  protected readonly raw = signal('1134567890');
  protected readonly formatted = signal('(11) 3456-7890');
}
