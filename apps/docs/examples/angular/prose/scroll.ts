import { Component } from '@angular/core';
import { SlProse, SlProseScroll } from '@slotted/angular/prose';

@Component({
  selector: 'app-prose-scroll',
  imports: [SlProse, SlProseScroll],
  template: `
    <div slProse>
      <div slProseScroll labelledBy="prose-scroll-caption">
        <table>
          <caption id="prose-scroll-caption">
            Inbound orders this week
          </caption>
          <thead>
            <tr>
              <th>Order</th>
              <th>Supplier</th>
              <th>Warehouse</th>
              <th>Carrier</th>
              <th>Expected</th>
              <th>Lines</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>PO-4471</td>
              <td>Fjord Textiles</td>
              <td>Rotterdam</td>
              <td>Harbor Freight</td>
              <td>Mon, Nov 3</td>
              <td>12</td>
              <td>Received</td>
            </tr>
            <tr>
              <td>PO-4478</td>
              <td>Ridgeline Tools</td>
              <td>Lyon</td>
              <td>Alpine Cargo</td>
              <td>Wed, Nov 5</td>
              <td>4</td>
              <td>In transit</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class ProseScrollExample {}
