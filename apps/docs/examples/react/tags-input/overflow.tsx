import { Stack } from '@slotted/react/stack';
import { TagsInput } from '@slotted/react/tags-input';

const MANY = [
  'ana.pereira@northwind.example',
  'wei.zhang@northwind.example',
  'marcus.okafor@northwind.example',
  'priya.raman@northwind.example',
  'lucas.meyer@northwind.example',
  'sofia.rossi@northwind.example',
  'daniel.kim@northwind.example',
  'elena.petrova@northwind.example',
];

export default function TagsInputOverflow() {
  return (
    <Stack gap={4}>
      <TagsInput aria-label="Wrapping list" defaultValue={MANY} overflow="wrap" type="email" />
      <TagsInput
        aria-label="Collapsing list"
        defaultValue={MANY}
        overflow="collapse"
        type="email"
      />
    </Stack>
  );
}
