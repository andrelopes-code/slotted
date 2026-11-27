import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

const HANDLING =
  'Pallets arrive shrink-wrapped and stacked two high. Keep them upright, move them with the forks at the long side, and scan every pallet label at the dock before the carrier leaves. Report any torn wrap or crushed corner on the delivery note before signing.';

const RECEIVING =
  'Count the cartons against the advance shipping notice at the dock door. A shortfall above two cartons holds the whole delivery in the quarantine bay until the supplier confirms the correction in writing, and the inbound team posts the variance to the purchasing channel.';

export default function DescriptionListRevealExample() {
  const [open, setOpen] = useState(false);

  return (
    <Stack gap={4}>
      <DescriptionList
        layout="stack"
        messages={{ collapse: 'Collapse the note', reveal: 'Read the full note' }}
      >
        <DescriptionListItem>
          <DescriptionListTerm>Handling note</DescriptionListTerm>
          <DescriptionListDescription clamp={2}>{HANDLING}</DescriptionListDescription>
        </DescriptionListItem>

        <DescriptionListItem>
          <DescriptionListTerm>Receiving note</DescriptionListTerm>
          <DescriptionListDescription clamp={2} revealed={open} onRevealedChange={setOpen}>
            {RECEIVING}
          </DescriptionListDescription>
        </DescriptionListItem>
      </DescriptionList>

      <Text size="sm" tone="muted">
        {open ? 'The receiving note is expanded.' : 'The receiving note is clamped to two lines.'}
      </Text>
    </Stack>
  );
}
