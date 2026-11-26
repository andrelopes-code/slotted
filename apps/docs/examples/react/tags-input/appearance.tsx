import { Stack } from '@slotted/react/stack';
import { TagsInput } from '@slotted/react/tags-input';

const HELD = ['ana.pereira@northwind.example'];

export default function TagsInputAppearance() {
  return (
    <Stack gap={3}>
      <TagsInput aria-label="To" size="sm" defaultValue={HELD} type="email" />
      <TagsInput aria-label="To" size="md" defaultValue={HELD} type="email" />
      <TagsInput aria-label="To" size="lg" defaultValue={HELD} type="email" />
      <TagsInput aria-label="To" variant="outline" defaultValue={HELD} type="email" />
      <TagsInput aria-label="To" variant="subtle" defaultValue={HELD} type="email" />
      <TagsInput aria-label="To" variant="plain" defaultValue={HELD} type="email" />
    </Stack>
  );
}
