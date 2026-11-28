import { Component } from '@angular/core';
import { SlTransfer } from '@slotted/angular/transfer';
import type { TransferItem } from '@slotted/angular/transfer';

const NAMES = [
  'Shipping box',
  'Bubble mailer',
  'Packing tape',
  'Pallet wrap',
  'Barcode label',
  'Void fill',
  'Corner guard',
  'Carton sealer',
  'Pick tote',
  'Dunnage bag',
];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', 'Bulk'];

@Component({
  selector: 'app-transfer-virtual',
  imports: [SlTransfer],
  template: `
    <div slTransfer aria-label="Packaging catalog" virtual [itemSize]="34" [items]="products"></div>
  `,
})
export class TransferVirtual {
  protected readonly products: TransferItem[] = Array.from({ length: 2000 }, (_, index) => ({
    key: `SKU-${String(index + 1).padStart(4, '0')}`,
    label: `${NAMES[index % NAMES.length]}, ${SIZES[Math.floor(index / NAMES.length) % SIZES.length]}`,
    description: `SKU-${String(index + 1).padStart(4, '0')}`,
  }));
}
