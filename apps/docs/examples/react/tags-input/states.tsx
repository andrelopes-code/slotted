import { Stack } from '@slotted/react/stack';
import { TagsInput } from '@slotted/react/tags-input';

const HELD = ['ana.pereira@northwind.example', 'wei.zhang@northwind.example'];

export default function TagsInputStates() {
  return (
    <Stack gap={4}>
      <TagsInput aria-label="Disabled" defaultValue={HELD} disabled type="email" />
      <TagsInput aria-label="Read-only" defaultValue={HELD} readOnly type="email" />
      <TagsInput aria-label="Required" placeholder="Add a recipient" required type="email" />
      <TagsInput aria-label="Invalid" invalid placeholder="Add a recipient" required type="email" />
    </Stack>
  );
}
