import { CodeBlock } from '@slotted/react/code-block';

const SOURCE = `{
  "order": "SO-1187",
  "customer": "Harbor & Pine",
  "terms": "Net 30",
  "total": 1240,
  "currency": "USD"
}`;

export default function CodeBlockFocus() {
  return <CodeBlock code={SOURCE} language="json" marks={{ focus: '3-5' }} title="order.json" />;
}
