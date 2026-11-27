import { CodeBlock } from '@slotted/react/code-block';

const LOG = Array.from({ length: 24 }, (_, index) => {
  const zone = ['zone A', 'zone B', 'zone C'][index % 3];

  return `06:${String(index * 2).padStart(2, '0')}  picked  SO-${1180 + index}  ${zone}`;
}).join('\n');

export default function CodeBlockMaxLines() {
  return <CodeBlock code={LOG} language="text" lineNumbers maxLines={10} title="picking.log" />;
}
