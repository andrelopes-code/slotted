import { Prose } from '@slotted/react/prose';
import { Stack } from '@slotted/react/stack';

const SIZES = ['md', 'lg', 'xl'] as const;

export default function ProseSizes() {
  return (
    <Stack gap={6}>
      {SIZES.map((size) => (
        <Prose key={size} size={size}>
          <h3>{`Reorder point, size ${size}`}</h3>
          <p>A product is reordered when its stock falls to the point set for its warehouse.</p>
        </Prose>
      ))}
    </Stack>
  );
}
