import { useEffect, useState } from 'react';

import { Link } from '@slotted/react/link';
import { Markdown } from '@slotted/react/markdown';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function MarkdownStates() {
  const [failed, setFailed] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!loading) return undefined;

    const timer = setTimeout(() => {
      setLoading(false);
      setFailed(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, [loading]);

  function handleRetry() {
    setFailed(false);
    setLoading(true);
  }

  return (
    <Stack gap={5}>
      <Text size="sm" tone="muted">
        loading
      </Text>
      <Markdown loading size="md" tree={null} />

      <Text size="sm" tone="muted">
        empty
      </Text>
      <Markdown
        empty={
          <>
            No handover notes yet. <Link href="#new-note">Write the first one</Link>.
          </>
        }
        size="md"
        tree={null}
      />

      <Text size="sm" tone="muted">
        error with onRetry
      </Text>
      <Markdown
        loading={loading}
        onRetry={handleRetry}
        size="md"
        status={failed ? 'error' : 'ready'}
        tree={null}
      />
    </Stack>
  );
}
