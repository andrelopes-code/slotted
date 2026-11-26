import { TagsInput } from '@slotted/react/tags-input';

export default function TagsInputBasic() {
  return (
    <TagsInput
      aria-label="To"
      defaultValue={['ana.pereira@northwind.example', 'wei.zhang@northwind.example']}
      placeholder="Add a recipient"
      type="email"
    />
  );
}
