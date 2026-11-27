import { Component } from '@angular/core';
import {
  SlSection,
  SlSectionBody,
  SlSectionHeader,
  SlSectionHeading,
  SlSectionTitle,
} from '@slotted/angular/section';
import {
  SlTable,
  SlTableBody,
  SlTableCell,
  SlTableColumnHeader,
  SlTableContent,
  SlTableHead,
  SlTableRow,
  SlTableRowHeader,
} from '@slotted/angular/table';

const STOCK = [
  { sku: 'CR-012', product: 'Cordage, 12 mm', onHand: 400 },
  { sku: 'SH-204', product: 'Shackles, galvanized', onHand: 120 },
  { sku: 'PW-500', product: 'Pallet wrap, 500 mm', onHand: 48 },
] as const;

@Component({
  selector: 'app-section-bleed',
  imports: [
    SlSection,
    SlSectionBody,
    SlSectionHeader,
    SlSectionHeading,
    SlSectionTitle,
    SlTable,
    SlTableBody,
    SlTableCell,
    SlTableColumnHeader,
    SlTableContent,
    SlTableHead,
    SlTableRow,
    SlTableRowHeader,
  ],
  template: `
    <section slSection ground="surface">
      <div slSectionHeader>
        <div slSectionTitle>
          <h1 slSectionHeading>Stock on hand</h1>
        </div>
      </div>
      <div slSectionBody bleed>
        <div slTable [columns]="3">
          <div slTableContent>
            <thead slTableHead>
              <tr slTableRow>
                <th slTableColumnHeader>SKU</th>
                <th slTableColumnHeader>Product</th>
                <th slTableColumnHeader numeric>On hand</th>
              </tr>
            </thead>
            <tbody slTableBody>
              @for (item of stock; track item.sku) {
                <tr slTableRow>
                  <th slTableRowHeader>{{ item.sku }}</th>
                  <td slTableCell>{{ item.product }}</td>
                  <td slTableCell numeric>{{ item.onHand }}</td>
                </tr>
              }
            </tbody>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class SectionBleedExample {
  readonly stock = STOCK;
}
