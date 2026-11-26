import { Stack } from '@slotted/react/stack';
import { TagsInput } from '@slotted/react/tags-input';

export default function TagsInputEditing() {
  return (
    <Stack gap={4}>
      <TagsInput
        aria-label="Approvers, in order"
        defaultValue={[
          'ana.pereira@northwind.example',
          'wei.zhang@northwind.example',
          'marcus.okafor@northwind.example',
        ]}
        editable
        reorderable
        type="email"
      />
      <TagsInput
        aria-label="Cc"
        defaultValue={['support@northwind.example', 'daniel.kim@northwind.example']}
        lockedValues={['support@northwind.example']}
        type="email"
      />
    </Stack>
  );
}
