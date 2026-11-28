import { Upload } from '@slotted/react/upload';
import { Stack } from '@slotted/react/stack';

export default function UploadSourcesExample() {
  return (
    <Stack gap={5}>
      <Upload directory label="Scanned receiving folder" maxFiles={400} multiple />

      <Upload
        accept="image/*"
        capture="environment"
        label="Photograph the damaged pallet"
        variant="button"
      />

      <Upload allowDrop={false} label="Picker and paste only" />

      <Upload allowPaste={false} label="Picker and drop only" />

      <Upload clickToBrowse={false} label="Only the trigger opens the picker" />
    </Stack>
  );
}
