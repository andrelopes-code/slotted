import { Stack } from '@slotted/react/stack';
import { TagsInput } from '@slotted/react/tags-input';

export default function TagsInputDuplicates() {
  return (
    <Stack gap={4}>
      <TagsInput
        aria-label="Recipients"
        defaultValue={['ana.pereira@northwind.example', 'wei.zhang@northwind.example']}
        placeholder="Type ANA.PEREIRA@NORTHWIND.EXAMPLE"
        type="email"
      />
      <TagsInput
        allowDuplicates
        aria-label="Line items"
        defaultValue={['Pallet wrap', 'Pallet wrap']}
        placeholder="Add an item"
      />
    </Stack>
  );
}
