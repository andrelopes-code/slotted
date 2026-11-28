import { Component } from '@angular/core';
import { SlChart } from '@slotted/angular/chart';

@Component({
  selector: 'app-chart-scatter',
  imports: [SlChart],
  template: `
    <figure
      slChart
      description="Dot area is the number of parcels in the express shipment"
      recordKey="id"
      title="Transit time by distance"
      [data]="shipments"
      [series]="series"
      [x]="x"
      [y]="y"
    ></figure>
  `,
})
export class ChartScatterExample {
  protected readonly shipments = [
    { id: 'E-1001', distance: 120, express: 1.4, ground: null, parcels: 38 },
    { id: 'E-1002', distance: 340, express: 2.1, ground: null, parcels: 12 },
    { id: 'E-1003', distance: 620, express: 2.8, ground: null, parcels: 55 },
    { id: 'E-1004', distance: 910, express: 3.2, ground: null, parcels: 21 },
    { id: 'E-1005', distance: 1480, express: 4.1, ground: null, parcels: 30 },
    { id: 'G-2001', distance: 150, express: null, ground: 2.2, parcels: null },
    { id: 'G-2002', distance: 380, express: null, ground: 3.1, parcels: null },
    { id: 'G-2003', distance: 700, express: null, ground: 4.4, parcels: null },
    { id: 'G-2004', distance: 1020, express: null, ground: 5.6, parcels: null },
    { id: 'G-2005', distance: 1500, express: null, ground: 7.3, parcels: null },
  ] as const;

  protected readonly series = [
    { kind: 'scatter', field: 'express', label: 'Express', sizeField: 'parcels' },
    { kind: 'scatter', field: 'ground', label: 'Ground' },
  ] as const;

  protected readonly x = { field: 'distance', type: 'value', label: 'Distance (km)' } as const;

  protected readonly y = { label: 'Transit (days)' } as const;
}
