import { CodeBlock } from '@slotted/react/code-block';
import { Stack } from '@slotted/react/stack';

export default function CodeBlockLoading() {
  return (
    <Stack gap={4}>
      <CodeBlock code="" language="text" loading title="inventory-sync.log" />
      <CodeBlock code="" language="text" lineNumbers title="exceptions.log" />
    </Stack>
  );
}
