import { Link } from '@slotted/react/link';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';
import { VisuallyHidden } from '@slotted/react/visually-hidden';

export default function VisuallyHiddenSkipLink() {
  return (
    <Stack gap={3}>
      <VisuallyHidden focusable>
        <Link href="#orders-today">Skip to the orders</Link>
      </VisuallyHidden>
      <Heading id="orders-today" level={2} size="sm" tabIndex={-1}>
        Orders placed today
      </Heading>
      <Text size="sm" tone="muted">
        Press Tab: the link appears while it has focus. Press Enter: focus moves to the heading.
      </Text>
    </Stack>
  );
}
