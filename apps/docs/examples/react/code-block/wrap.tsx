import { CodeBlock } from '@slotted/react/code-block';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

const SOURCE = `curl --request POST --header "Authorization: Bearer $NORTHWIND_TOKEN" --header "Content-Type: application/json" --data '{"sku":"OAK-90","warehouse":"reno","quantity":120}' https://api.northwind.example/v1/stock-adjustments`;

export default function CodeBlockWrap() {
  const [wrap, setWrap] = useState(false);
  const [reason, setReason] = useState('none');

  return (
    <Stack gap={3}>
      <CodeBlock
        code={SOURCE}
        language="sh"
        onWrapChange={(value, request) => {
          setWrap(value);
          setReason(request.reason);
        }}
        title="adjust-stock.sh"
        wrap={wrap}
      />
      <Text size="sm" tone="muted">
        Wrap: {wrap ? 'on' : 'off'}. Last change: {reason}.
      </Text>
    </Stack>
  );
}
