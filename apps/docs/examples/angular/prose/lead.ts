import { Component } from '@angular/core';
import { SlProse, SlProseLead } from '@slotted/angular/prose';

@Component({
  selector: 'app-prose-lead',
  imports: [SlProse, SlProseLead],
  template: `
    <div slProse>
      <h2>Closing the month</h2>
      <p slProseLead>Everything finance needs to lock the ledger for October.</p>
      <p>
        Closing runs in three steps: reconcile the bank feeds, post the accruals, and review the
        variance report.
      </p>
      <p>Once the ledger is locked, a correction is posted to the following month.</p>
    </div>
  `,
})
export class ProseLeadExample {}
