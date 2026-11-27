import { Markdown } from '@slotted/react/markdown';

const SOURCE = `Book a shipment with one call:

\`\`\`ts title="ship.ts" {2}
import { book } from '@northwind/logistics';
await book({ order: 48213, carrier: 'harbor-line' });
\`\`\`

The tracking events are listed with:

\`\`\`sh showLineNumbers
nw track --order 48213
nw track --order 48213 --since 24h
\`\`\``;

export default function MarkdownCode() {
  return <Markdown size="md" source={SOURCE} />;
}
