import { useState } from 'react';

import type { MarkdownNode } from '@slotted/core/markdown';
import { Markdown } from '@slotted/react/markdown';
import type { MarkdownTaskChange } from '@slotted/react/markdown';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const TASKS = [
  'Confirm the pickup window',
  'Print the packing list',
  'Attach the customs forms',
  'Release the order',
];

export default function MarkdownTasks() {
  const [done, setDone] = useState([true, false, false, false]);

  const tree = toTree(done);

  function handleTaskChange({ index, checked }: MarkdownTaskChange) {
    setDone((current) => current.map((value, position) => (position === index ? checked : value)));
  }

  return (
    <Stack gap={5}>
      <Text size="sm" tone="muted">
        With onTaskChange
      </Text>
      <Markdown onTaskChange={handleTaskChange} size="md" tree={tree} />

      <Text size="sm" tone="muted">
        Without onTaskChange
      </Text>
      <Markdown size="md" tree={tree} />
    </Stack>
  );
}

function toTree(done: readonly boolean[]): MarkdownNode {
  return {
    type: 'root',
    children: [
      {
        type: 'list',
        ordered: false,
        spread: false,
        children: TASKS.map((task, index) => ({
          type: 'listItem',
          checked: done[index] ?? false,
          spread: false,
          children: [{ type: 'paragraph', children: [{ type: 'text', value: task }] }],
        })),
      },
    ],
  };
}
