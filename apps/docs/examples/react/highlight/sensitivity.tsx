import { Highlight } from '@slotted/react/highlight';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const SENSITIVITIES = ['base', 'accent', 'case', 'variant'] as const;

export default function HighlightSensitivity() {
  return (
    <Stack gap={3}>
      {SENSITIVITIES.map((sensitivity) => (
        <Inline justify="between" key={sensitivity}>
          <Highlight query="cafe" sensitivity={sensitivity} text="Cafe Café CAFÉ cafe cafè" />
          <Text size="sm" tone="muted">
            {sensitivity}
          </Text>
        </Inline>
      ))}
    </Stack>
  );
}
