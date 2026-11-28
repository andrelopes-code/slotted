import { Component } from '@angular/core';
import { SlSparkline } from '@slotted/angular/sparkline';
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

const PERCENT = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, style: 'percent' });

@Component({
  selector: 'app-sparkline-table',
  imports: [
    SlSparkline,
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
          Fill rate by warehouse, last 8 weeks
        </caption>
        <thead slTableHead>
          <tr slTableRow>
            <th slTableColumnHeader>Warehouse</th>
            <th slTableColumnHeader numeric>Fill rate</th>
            <th slTableColumnHeader>Trend</th>
          </tr>
        </thead>
        <tbody slTableBody>
          @for (line of lines; track line.name) {
            <tr slTableRow [value]="line.name">
              <th slTableRowHeader text="nowrap">{{ line.name }}</th>
              <td slTableCell numeric>
                {{ percent.format(line.fillRate.at(-1) ?? 0) }}
              </td>
              <td slTableCell>
                <span
                  slSparkline
                  [data]="line.fillRate"
                  [label]="line.name + ' fill rate'"
                  size="sm"
                ></span>
              </td>
            </tr>
          }
        </tbody>
      </div>
    </div>
  `,
})
export class SparklineTable {
  readonly percent = PERCENT;
  readonly lines = [
    { name: 'Reno', fillRate: [0.929, 0.934, 0.931, 0.938, 0.942, 0.936, 0.945, 0.951] },
    { name: 'Columbus', fillRate: [0.962, 0.958, 0.955, 0.951, 0.953, 0.947, 0.944, 0.941] },
    { name: 'Savannah', fillRate: [0.918, 0.921, 0.915, 0.924, 0.919, 0.922, 0.926, 0.923] },
  ] as const;
}
