import { Component } from '@angular/core';
import { SlMeter } from '@slotted/angular/meter';
import {
  SlTable,
  SlTableBody,
  SlTableCaption,
  SlTableCell,
  SlTableColumnHeader,
  SlTableContent,
  SlTableHead,
  SlTableRow,
  SlTableRowHeader,
} from '@slotted/angular/table';

const WAREHOUSES = [
  { name: 'Reno', used: 68 },
  { name: 'Columbus', used: 91 },
  { name: 'Savannah', used: 45 },
  { name: 'Memphis', used: 23 },
] as const;

@Component({
  selector: 'app-meter-in-table',
  imports: [
    SlMeter,
    SlTable,
    SlTableBody,
    SlTableCaption,
    SlTableCell,
    SlTableColumnHeader,
    SlTableContent,
    SlTableHead,
    SlTableRow,
    SlTableRowHeader,
  ],
  template: `
    <div slTable [columns]="3">
      <div slTableContent>
        <caption slTableCaption>
          Warehouse capacity in use
        </caption>
        <thead slTableHead>
          <tr slTableRow>
            <th slTableColumnHeader>Warehouse</th>
            <th slTableColumnHeader numeric>Used</th>
            <th slTableColumnHeader>Proportion</th>
          </tr>
        </thead>
        <tbody slTableBody>
          @for (warehouse of warehouses; track warehouse.name) {
            <tr slTableRow>
              <th slTableRowHeader>{{ warehouse.name }}</th>
              <td slTableCell numeric>{{ warehouse.used }}%</td>
              <td slTableCell>
                <div slMeter decorative [value]="warehouse.used"></div>
              </td>
            </tr>
          }
        </tbody>
      </div>
    </div>
  `,
})
export class MeterInTable {
  readonly warehouses = WAREHOUSES;
}
