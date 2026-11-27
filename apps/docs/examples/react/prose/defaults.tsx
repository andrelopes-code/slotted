import { Prose, ProseDefaultsProvider } from '@slotted/react/prose';
import { Stack } from '@slotted/react/stack';

export default function ProseDefaultsExample() {
  return (
    <ProseDefaultsProvider flow="tight" size="md">
      <Stack gap={6}>
        <Prose>
          <h3>Pick list 4471</h3>
          <p>Regions read their size and flow from the provider.</p>
        </Prose>
        <Prose size="xl">
          <h3>Pick list 4472</h3>
          <p>This region states its own size and keeps the flow of the provider.</p>
        </Prose>
      </Stack>
    </ProseDefaultsProvider>
  );
}
