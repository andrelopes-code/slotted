import { Component } from '@angular/core';
import {
  SlSection,
  SlSectionBleed,
  SlSectionBody,
  SlSectionHeader,
  SlSectionHeading,
  SlSectionTitle,
} from '@slotted/angular/section';
import { SlStack } from '@slotted/angular/stack';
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
import { SlText } from '@slotted/angular/typography';

const SHIPMENTS = [
  { id: 'SH-7701', carrier: 'Northwind Freight', pallets: 12 },
  { id: 'SH-7702', carrier: 'Coastal Haulage', pallets: 8 },
  { id: 'SH-7703', carrier: 'Summit Express', pallets: 21 },
] as const;

@Component({
  selector: 'app-section-inset',
  imports: [
    SlSection,
    SlSectionBleed,
    SlSectionBody,
    SlSectionHeader,
    SlSectionHeading,
    SlSectionTitle,
    SlStack,
    SlTable,
    SlTableBody,
    SlTableCell,
    SlTableColumnHeader,
    SlTableContent,
    SlTableHead,
    SlTableRow,
    SlTableRowHeader,
    SlText,
  ],
  template: `
    <section slSection ground="surface">
      <div slSectionHeader>
        <div slSectionTitle>
          <h1 slSectionHeading>Outbound shipments</h1>
        </div>
      </div>
      <div slSectionBody>
        <div slStack [gap]="5">
          <p slText size="sm">Three shipments leave the Reno dock before noon.</p>
          <div slSectionBleed>
            <div slTable [columns]="3">
              <div slTableContent>
                <thead slTableHead>
                  <tr slTableRow>
                    <th slTableColumnHeader>Shipment</th>
                    <th slTableColumnHeader>Carrier</th>
                    <th slTableColumnHeader numeric>Pallets</th>
                  </tr>
                </thead>
                <tbody slTableBody>
                  @for (shipment of shipments; track shipment.id) {
                    <tr slTableRow>
                      <th slTableRowHeader>{{ shipment.id }}</th>
                      <td slTableCell>{{ shipment.carrier }}</td>
                      <td slTableCell numeric>{{ shipment.pallets }}</td>
                    </tr>
                  }
                </tbody>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class SectionInsetExample {
  readonly shipments = SHIPMENTS;
}
