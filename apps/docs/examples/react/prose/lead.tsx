import { Prose, ProseLead } from '@slotted/react/prose';

export default function ProseLeadExample() {
  return (
    <Prose>
      <h2>Closing the month</h2>
      <ProseLead>Everything finance needs to lock the ledger for October.</ProseLead>
      <p>
        Closing runs in three steps: reconcile the bank feeds, post the accruals, and review the
        variance report.
      </p>
      <p>Once the ledger is locked, a correction is posted to the following month.</p>
    </Prose>
  );
}
