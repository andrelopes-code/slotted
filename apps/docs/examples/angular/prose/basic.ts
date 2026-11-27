import { Component } from '@angular/core';
import { SlProse } from '@slotted/angular/prose';

@Component({
  selector: 'app-prose-basic',
  imports: [SlProse],
  template: `
    <div slProse>
      <h2>Receiving a purchase order</h2>
      <p>
        A purchase order is received when the dock team has scanned every pallet against the advance
        ship notice from the supplier. Open the order in <strong>Inbound</strong>, then confirm each
        line.
      </p>
      <ol>
        <li>Scan the label on the pallet.</li>
        <li>Count the cartons and enter the total.</li>
        <li>Move the pallet to its putaway location.</li>
      </ol>
      <p>
        A line that differs from the notice is held in <code>Quarantine</code> until a buyer
        approves it.
      </p>
    </div>
  `,
})
export class ProseBasic {}
