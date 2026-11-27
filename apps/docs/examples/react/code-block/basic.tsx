import { CodeBlock } from '@slotted/react/code-block';

const SOURCE = `export function reorderPoint(demand: number, leadDays: number, safety: number) {
  const leadTimeDemand = demand * leadDays;

  return Math.ceil(leadTimeDemand) + safety;
}`;

export default function CodeBlockBasic() {
  return <CodeBlock code={SOURCE} language="ts" lineNumbers title="reorder-point.ts" />;
}
