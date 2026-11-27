import { CodeBlock } from '@slotted/react/code-block';

const SOURCE = `const order = await orders.get('SO-1187');
const total = order.lines.reduce((sum, line) => sum + line.price, 0);
await invoices.create({ order: order.id, total });
await carriers.book(order.id, 'atlas-freight');
await notify(order.customer);
console.log(order.legacyStatus);`;

export default function CodeBlockMarks() {
  return (
    <CodeBlock
      code={SOURCE}
      language="ts"
      lineNumbers
      marks={{ highlight: '1-2', warning: [4], error: '6' }}
      title="close-order.ts"
    />
  );
}
