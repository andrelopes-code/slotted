import { Stack } from '@slotted/react/stack';
import { TagsInput } from '@slotted/react/tags-input';

const addressesIn = (text: string): string[] => text.match(/[^\s@,"<>]+@[^\s,">]+/g) ?? [];

const DELIMITERS = [',', ';'];

export default function TagsInputPaste() {
  return (
    <Stack gap={4}>
      <TagsInput
        aria-label="Cc"
        delimiters={DELIMITERS}
        placeholder="Separate with a comma or a semicolon"
        type="email"
      />
      <TagsInput
        aria-label="To"
        placeholder="Paste from a mail client"
        split={addressesIn}
        type="email"
      />
    </Stack>
  );
}
