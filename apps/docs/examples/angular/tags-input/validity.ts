import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTagsInput } from '@slotted/angular/tags-input';

const SKU = /^SKU-\d{4}$/;

const validateSku = (text: string): boolean | string =>
  SKU.test(text) || 'Use the format SKU-0000.';

@Component({
  selector: 'app-tags-input-validity',
  imports: [SlStack, SlTagsInput],
  template: `
    <div slStack [gap]="4">
      <sl-tags-input aria-label="To" type="email" [defaultValue]="recipients" />
      <sl-tags-input aria-label="SKUs" [defaultValue]="skus" [validateValue]="validateSku" />
    </div>
  `,
})
export class TagsInputValidity {
  protected readonly recipients = [
    'ana.pereira@northwind.example',
    'jhon.company',
    'wei.zhang@northwind.example',
  ];

  protected readonly skus = ['SKU-1042', 'sku-9'];

  protected readonly validateSku = validateSku;
}
