import type { MarkdownNode } from '@slotted/core/markdown';
import { Markdown } from '@slotted/react/markdown';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const SOURCE = `A message from the supplier portal:

<script>alert('x')</script>

[Download the invoice](javascript:alert(document.cookie)) ![company logo](data:image/svg+xml;base64,AAAA)

A valid link: [shipping terms](https://northwind.example/terms).`;

const ALLOW = ['paragraph', 'text', 'emphasis', 'strong', 'link'];

const TREE: MarkdownNode = {
  type: 'root',
  children: [
    { type: 'heading', depth: 2, children: [{ type: 'text', value: 'Weekly summary' }] },
    {
      type: 'paragraph',
      children: [
        { type: 'text', value: 'Three pickups were ' },
        { type: 'strong', children: [{ type: 'text', value: 'late' }] },
        { type: 'text', value: '. See the ' },
        {
          type: 'link',
          url: '/reports/late-pickups',
          children: [{ type: 'text', value: 'report' }],
        },
        { type: 'text', value: '.' },
      ],
    },
    {
      type: 'list',
      ordered: false,
      children: [
        {
          type: 'listItem',
          children: [{ type: 'paragraph', children: [{ type: 'text', value: 'Harbor Line' }] }],
        },
        {
          type: 'listItem',
          children: [{ type: 'paragraph', children: [{ type: 'text', value: 'Coastal Express' }] }],
        },
      ],
    },
  ],
};

export default function MarkdownSanitisation() {
  return (
    <Stack gap={5}>
      <Text size="sm" tone="muted">
        Default policy
      </Text>
      <Markdown size="md" source={SOURCE} />

      <Text size="sm" tone="muted">
        allow with unwrapDisallowed
      </Text>
      <Markdown allow={ALLOW} size="md" tree={TREE} unwrapDisallowed />
    </Stack>
  );
}
