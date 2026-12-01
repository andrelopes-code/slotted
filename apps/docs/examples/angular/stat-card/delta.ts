import { Component } from '@angular/core';
import { SlStatDelta } from '@slotted/angular/stat-card';

@Component({
  selector: 'app-stat-card-delta',
  imports: [SlStatDelta],
  template: `
    <table>
      <tbody>
        @for (row of rows; track row.label) {
          <tr>
            <th scope="row">{{ row.label }}</th>
            <td>{{ row.value }}</td>
            <td><span slStatDelta [goodWhen]="row.goodWhen" [value]="row.delta"></span></td>
          </tr>
        }
      </tbody>
    </table>
  `,
})
export class StatCardDelta {
  readonly rows = [
    { label: 'Open orders', value: 1510, delta: 0.124, goodWhen: 'up' },
    { label: 'Average lead time', value: 4.6, delta: -0.073, goodWhen: 'down' },
    { label: 'Returns', value: 38, delta: 0, goodWhen: 'down' },
  ] as const;
}
