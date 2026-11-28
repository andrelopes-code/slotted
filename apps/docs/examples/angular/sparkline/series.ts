import { Component } from '@angular/core';
import { SlSparkline } from '@slotted/angular/sparkline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-sparkline-series',
  imports: [SlSparkline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      @for (warehouse of warehouses; track warehouse.name) {
        <div slStack [gap]="1">
          <span slText size="sm" tone="muted"
            >{{ warehouse.name }}, series {{ warehouse.series }}</span
          >
          <span
            slSparkline
            [data]="warehouse.shipments"
            [label]="warehouse.name + ' shipments'"
            [series]="warehouse.series"
          ></span>
        </div>
      }
    </div>
  `,
})
export class SparklineSeriesExample {
  readonly warehouses = [
    { name: 'Reno', series: 1, shipments: [210, 224, 218, 240, 236, 251, 262, 270] },
    { name: 'Columbus', series: 2, shipments: [180, 176, 190, 185, 199, 204, 198, 212] },
    { name: 'Savannah', series: 3, shipments: [150, 162, 158, 171, 166, 174, 181, 177] },
    { name: 'Dallas', series: 4, shipments: [240, 232, 245, 238, 251, 247, 258, 266] },
    { name: 'Memphis', series: 5, shipments: [120, 131, 127, 138, 142, 139, 147, 153] },
    { name: 'Phoenix', series: 6, shipments: [95, 102, 99, 108, 104, 113, 110, 119] },
    { name: 'Denver', series: 7, shipments: [135, 128, 140, 133, 129, 142, 138, 146] },
    { name: 'Atlanta', series: 8, shipments: [205, 211, 207, 219, 225, 221, 232, 238] },
  ] as const;
}
