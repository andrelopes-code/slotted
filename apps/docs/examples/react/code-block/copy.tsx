import { CodeBlock } from '@slotted/react/code-block';
import type { CodeBlockCopyRequest } from '@slotted/react/code-block';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

const SOURCE = `const retries = 3;
const retries = 5;
const timeoutMs = 4000;`;

export default function CodeBlockCopy() {
  const [message, setMessage] = useState('Nothing copied yet.');

  function handleCopy(request: CodeBlockCopyRequest) {
    setMessage(
      request.copied
        ? `Copied ${request.value.length} characters.`
        : 'The platform refused the copy.',
    );
  }

  return (
    <Stack gap={3}>
      <Text size="sm" tone="muted">
        Default: the removed line stays out of the copy.
      </Text>
      <CodeBlock
        code={SOURCE}
        language="ts"
        marks={{ add: '2', remove: '1' }}
        onCopy={handleCopy}
        title="retry.ts"
      />

      <Text size="sm" tone="muted">
        copyRemoved: the removed line is copied.
      </Text>
      <CodeBlock
        code={SOURCE}
        copyRemoved
        language="ts"
        marks={{ add: '2', remove: '1' }}
        onCopy={handleCopy}
        title="retry.ts"
      />

      <Text size="sm" tone="muted">
        copy=false: no control.
      </Text>
      <CodeBlock code={SOURCE} copy={false} language="ts" title="retry.ts" />

      <Text size="sm">{message}</Text>
    </Stack>
  );
}
