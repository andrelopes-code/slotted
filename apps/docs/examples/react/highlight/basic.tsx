import { Highlight } from '@slotted/react/highlight';
import { Stack } from '@slotted/react/stack';

const SUPPLIERS = [
  'Blueberry Foods',
  'Gooseberry Transport',
  'Cloudberry Logistics',
  'Harbor Pine',
];

export default function HighlightBasic() {
  return (
    <Stack gap={2}>
      {SUPPLIERS.map((supplier) => (
        <Highlight key={supplier} query="berr" text={supplier} />
      ))}
    </Stack>
  );
}
