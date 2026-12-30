import { Component } from '@angular/core';
import { SlInlineEdit, SlInlineEditEditor } from '@slotted/angular/inline-edit';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-inline-edit-states',
  imports: [SlInlineEdit, SlInlineEditEditor, SlStack, SlTextField, SlTextFieldInput],
  template: `
    <div slStack [gap]="4">
      <sl-inline-edit label="Contact">
        <ng-template slInlineEditEditor let-field>
          <div slTextField [size]="field.size">
            <input
              slTextFieldInput
              [attr.aria-label]="field.label"
              [attr.aria-describedby]="field.describedBy"
              [invalid]="field.invalid"
              [readonly]="field.readOnly"
              [value]="field.value"
              (valueChange)="field.setValue($event)"
            />
          </div>
        </ng-template>
      </sl-inline-edit>
      <sl-inline-edit label="Dock" value="Dock 4" [editing]="true">
        <ng-template slInlineEditEditor let-field>
          <div slTextField [size]="field.size">
            <input
              slTextFieldInput
              [attr.aria-label]="field.label"
              [attr.aria-describedby]="field.describedBy"
              [invalid]="field.invalid"
              [readonly]="field.readOnly"
              [value]="field.value"
              (valueChange)="field.setValue($event)"
            />
          </div>
        </ng-template>
      </sl-inline-edit>
      <sl-inline-edit disabled label="Status" value="Approved by finance" />
      <sl-inline-edit label="Order" readOnly value="SO-10482" />
    </div>
  `,
})
export class InlineEditStates {}
