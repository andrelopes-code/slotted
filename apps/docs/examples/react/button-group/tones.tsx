import { Button } from '@slotted/react/button';
import { ButtonGroup } from '@slotted/react/button-group';
import { Stack } from '@slotted/react/stack';

export default function ButtonGroupTones() {
  return (
    <Stack gap={3}>
      <ButtonGroup aria-label="Order intake" tone="accent">
        <Button>New order</Button>
        <Button>Import</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Output" tone="secondary">
        <Button>Export</Button>
        <Button>Print</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Archive" tone="neutral">
        <Button>Archive</Button>
        <Button>Restore</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Tracking" tone="info">
        <Button>Track</Button>
        <Button>Notify</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Approval" tone="success">
        <Button>Approve</Button>
        <Button>Reconcile</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Shipment hold" tone="warning">
        <Button>Hold shipment</Button>
        <Button>Flag</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Invoice removal" tone="danger">
        <Button>Void invoice</Button>
        <Button>Delete</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Review" tone="secondary" variant="outline">
        <Button>Reject</Button>
        <Button tone="success">Approve</Button>
        <Button>Defer</Button>
      </ButtonGroup>
    </Stack>
  );
}
