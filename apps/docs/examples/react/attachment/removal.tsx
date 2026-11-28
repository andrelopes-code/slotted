import { useState } from 'react';

import {
  Attachment,
  AttachmentBody,
  AttachmentDetail,
  AttachmentGroup,
  AttachmentLink,
  AttachmentPreview,
  AttachmentRemove,
  AttachmentActions,
} from '@slotted/react/attachment';
import type { AttachmentRemoveRequest } from '@slotted/react/attachment';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const initial = [
  { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000 },
  { name: 'rear-bumper.jpg', type: 'image/jpeg', size: 2_480_000 },
  { name: 'tow-invoice.pdf', type: 'application/pdf', size: 131_000 },
];

export default function AttachmentRemovalExample() {
  const [files, setFiles] = useState(initial);
  const [note, setNote] = useState('No file removed yet.');

  function handleRemove({ file, reason }: AttachmentRemoveRequest) {
    const by = reason === 'keyboard' ? 'the keyboard' : 'the remove control';

    setFiles((all) => all.filter((each) => each.name !== file.name));
    setNote(`Removed ${file.name} with ${by}.`);
  }

  function handleRestore() {
    setFiles(initial);
    setNote('No file removed yet.');
  }

  return (
    <Stack gap={4}>
      {files.length > 0 && (
        <AttachmentGroup aria-label="Attached to this claim" size="sm">
          {files.map((file) => (
            <Attachment file={file} key={file.name} onRemove={handleRemove}>
              <AttachmentPreview />
              <AttachmentBody>
                <AttachmentLink href="#files" />
                <AttachmentDetail />
              </AttachmentBody>
              <AttachmentActions>
                <AttachmentRemove />
              </AttachmentActions>
            </Attachment>
          ))}
        </AttachmentGroup>
      )}

      <Inline gap={3}>
        <Button onClick={handleRestore} size="sm" variant="outline">
          Restore files
        </Button>
        <Text role="status" size="sm" tone="muted">
          {note}
        </Text>
      </Inline>
    </Stack>
  );
}
