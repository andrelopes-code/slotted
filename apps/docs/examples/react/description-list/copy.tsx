import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
  type DescriptionListCopyRequest,
} from '@slotted/react/description-list';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

export default function DescriptionListCopyExample() {
  const [result, setResult] = useState('Nothing copied yet.');

  function handleCopy(request: DescriptionListCopyRequest) {
    setResult(describe(request));
  }

  return (
    <Stack gap={4}>
      <DescriptionList variant="ruled">
        <DescriptionListItem>
          <DescriptionListTerm>Customer ID</DescriptionListTerm>
          <DescriptionListDescription copy onCopy={handleCopy}>
            cus_8f3a29c1d4
          </DescriptionListDescription>
        </DescriptionListItem>

        <DescriptionListItem>
          <DescriptionListTerm>IBAN</DescriptionListTerm>
          <DescriptionListDescription copy copyValue="NL91ABNA0417164300" onCopy={handleCopy}>
            NL91 ABNA 0417 1643 00
          </DescriptionListDescription>
        </DescriptionListItem>
      </DescriptionList>

      <Text size="sm" tone="muted">
        {result}
      </Text>
    </Stack>
  );
}

function describe(request: DescriptionListCopyRequest): string {
  if (request.copied) return `Copied ${request.value}`;
  if (request.selected) return `The browser refused the write. ${request.value} is selected.`;
  return 'Nothing was copied.';
}
