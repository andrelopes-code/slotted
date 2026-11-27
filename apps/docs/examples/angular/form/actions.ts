import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlForm, SlFormActions } from '@slotted/angular/form';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-form-actions',
  imports: [SlButton, SlForm, SlFormActions, SlStack, SlText],
  template: `
    <form slForm>
      <div slStack [gap]="5">
        <p slText size="sm" tone="muted">end, the default</p>
        <div slFormActions align="end">
          <button slButton tone="secondary" type="button" variant="ghost">Cancel</button>
          <button slButton type="button">Save changes</button>
        </div>
        <p slText size="sm" tone="muted">start</p>
        <div slFormActions align="start">
          <button slButton type="button">Save changes</button>
          <button slButton tone="secondary" type="button" variant="ghost">Cancel</button>
        </div>
        <p slText size="sm" tone="muted">between</p>
        <div slFormActions align="between">
          <button slButton tone="danger" type="button" variant="ghost">Discard draft</button>
          <button slButton type="button">Save draft</button>
        </div>
        <p slText size="sm" tone="muted">stretch</p>
        <div slFormActions align="stretch">
          <button slButton tone="secondary" type="button" variant="outline">Cancel</button>
          <button slButton type="button">Save changes</button>
        </div>
      </div>
    </form>
  `,
})
export class FormActionsExample {}
