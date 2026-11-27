import { CodeBlock } from '@slotted/react/code-block';

const SOURCE = `export async function ship(parcel: Parcel) {
  const rate = carrier.rate(parcel);
  const label = carrier.label(parcel, rate);
  const rate = await carrier.quote(parcel);
  const label = await carrier.label(parcel, rate);
  await tracking.open(label.trackingNumber);
  return label;
}`;

export default function CodeBlockDiff() {
  return (
    <CodeBlock
      code={SOURCE}
      language="ts"
      lineNumbers
      marks={{ add: '4-6', remove: '2-3' }}
      start={41}
      title="ship.ts"
    />
  );
}
