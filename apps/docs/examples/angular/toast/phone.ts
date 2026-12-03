import { Component, inject } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlToastRegion, SlToastService } from '@slotted/angular/toast';

const SHIPMENTS = ['SH-2201', 'SH-2202', 'SH-2203'];

@Component({
  selector: 'app-toast-phone',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlInline,
    SlStack,
    SlTextField,
    SlTextFieldInput,
    SlToastRegion,
  ],
  /* A queue for this example. The root service serves the whole application. */
  providers: [SlToastService],
  template: `
    <sl-toast-region placement="bottom" />
    <div slStack [gap]="3">
      <div slField>
        <label slFieldLabel>Delivery note</label>
        <div slTextField>
          <input slTextFieldInput defaultValue="Leave at dock 4 before noon" />
        </div>
      </div>
      <div slInline [gap]="2">
        <button slButton type="button" (click)="saveTheNote()">Save the note</button>
        <button slButton variant="outline" type="button" (click)="receiveThreeShipments()">
          Receive three shipments
        </button>
      </div>
    </div>
  `,
})
export class ToastPhone {
  private readonly toasts = inject(SlToastService);

  protected saveTheNote(): void {
    this.toasts.show({
      title: 'Note saved',
      description: 'The driver sees it on the next stop.',
      tone: 'success',
    });
  }

  protected receiveThreeShipments(): void {
    SHIPMENTS.forEach((shipment) =>
      this.toasts.show({ title: `${shipment} received`, tone: 'success', duration: 0 }),
    );
  }
}
