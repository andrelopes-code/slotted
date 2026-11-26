import { Stack } from '@slotted/react/stack';
import { TagsInput } from '@slotted/react/tags-input';

export default function TagsInputPending() {
  return (
    <Stack gap={4}>
      <TagsInput aria-label="To" pendingOnBlur="commit" placeholder="Becomes a value on blur" />
      <TagsInput aria-label="Filter" pendingOnBlur="keep" placeholder="Stays as text on blur" />
      <TagsInput aria-label="Note" pendingOnBlur="discard" placeholder="Is emptied on blur" />
    </Stack>
  );
}
