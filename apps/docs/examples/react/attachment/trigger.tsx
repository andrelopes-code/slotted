import { useState } from 'react';

import {
  Attachment,
  AttachmentBody,
  AttachmentDetail,
  AttachmentLink,
  AttachmentPreview,
  AttachmentTrigger,
} from '@slotted/react/attachment';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const claim = { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000 };
const photo = { name: 'rear-bumper.jpg', type: 'image/jpeg', size: 2_480_000 };
const thumbnail =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%230f766e'/%3E%3C/svg%3E";

export default function AttachmentTriggerExample() {
  const [opened, setOpened] = useState<string | null>(null);

  const status = opened === null ? 'No viewer open.' : `Viewer open on ${opened}.`;

  function handleOpen() {
    setOpened(photo.name);
  }

  return (
    <Stack gap={3}>
      <Attachment file={claim}>
        <AttachmentPreview />
        <AttachmentBody>
          <AttachmentLink download href="#claim-form" />
          <AttachmentDetail />
        </AttachmentBody>
      </Attachment>
      <Attachment file={photo}>
        <AttachmentPreview src={thumbnail} />
        <AttachmentBody>
          <AttachmentTrigger onClick={handleOpen} />
          <AttachmentDetail />
        </AttachmentBody>
      </Attachment>
      <Text role="status" size="sm" tone="muted">
        {status}
      </Text>
    </Stack>
  );
}
