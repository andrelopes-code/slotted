import { useState } from 'react';
import type { MouseEvent } from 'react';

import type { MarkdownNode } from '@slotted/core/markdown';
import { Link } from '@slotted/react/link';
import { Markdown } from '@slotted/react/markdown';
import type { MarkdownExtensions, MarkdownRenderers } from '@slotted/react/markdown';
import { Stack } from '@slotted/react/stack';
import { Tag } from '@slotted/react/tag';
import { Text } from '@slotted/react/typography';

const TREE: MarkdownNode = {
  type: 'root',
  children: [
    {
      type: 'paragraph',
      children: [
        { type: 'mention', value: 'dana.ortiz' },
        { type: 'text', value: ' approved the carrier change and ' },
        { type: 'mention', value: 'luis.mendes' },
        { type: 'text', value: ' confirms the pickup. The details are in the ' },
        { type: 'link', url: '/orders/48213', children: [{ type: 'text', value: 'order record' }] },
        { type: 'text', value: '.' },
      ],
    },
  ],
};

const EXTENSIONS: MarkdownExtensions = {
  mention: ({ element }) => (
    <Tag inline size="sm">
      @{String(element.node.value)}
    </Tag>
  ),
};

export default function MarkdownRenderersExample() {
  const [route, setRoute] = useState('/');

  const renderers: MarkdownRenderers = {
    link: ({ element, children }) => (
      <Link href={element.href} onClick={(event) => handleNavigate(event, element.href)}>
        {children}
      </Link>
    ),
  };

  function handleNavigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    setRoute(href);
  }

  return (
    <Stack gap={4}>
      <Markdown extensions={EXTENSIONS} renderers={renderers} size="md" tree={TREE} />
      <Text size="sm" tone="muted">
        Current route: {route}
      </Text>
    </Stack>
  );
}
