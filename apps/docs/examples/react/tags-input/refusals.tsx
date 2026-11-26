import { useState } from 'react';

import { Stack } from '@slotted/react/stack';
import { TagsInput } from '@slotted/react/tags-input';
import { Text } from '@slotted/react/typography';

const REASONS: Record<string, string> = {
  duplicate: 'is already on the list',
  invalid: 'is not an address',
  limit: 'does not fit: the list holds three',
};

export default function TagsInputRefusals() {
  const [report, setReport] = useState('Nothing refused yet.');

  return (
    <Stack gap={3}>
      <TagsInput
        aria-label="Reviewers"
        defaultValue={['ana.pereira@northwind.example']}
        invalidValues="refuse"
        max={3}
        onValueRefuse={(values, { cause }) => setReport(`${values.join(', ')} ${REASONS[cause]}.`)}
        placeholder="Add a reviewer"
        type="email"
      />
      <Text size="sm" tone="muted">
        {report}
      </Text>
    </Stack>
  );
}
