import { Highlight, HighlightDefaultsProvider } from '@slotted/react/highlight';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function HighlightDefaultsExample() {
  return (
    <HighlightDefaultsProvider locale="sv">
      <Stack gap={3}>
        <Inline justify="between">
          <Highlight query="ar" text="Åre Ärla Arboga" />
          <Text size="sm" tone="muted">
            provider: sv
          </Text>
        </Inline>
        <Inline justify="between">
          <Highlight locale="en" query="ar" text="Åre Ärla Arboga" />
          <Text size="sm" tone="muted">
            locale: en
          </Text>
        </Inline>
      </Stack>
    </HighlightDefaultsProvider>
  );
}
