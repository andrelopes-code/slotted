import { useState } from 'react';

import {
  Attachment,
  AttachmentActions,
  AttachmentBody,
  AttachmentDetail,
  AttachmentLink,
  AttachmentPreview,
  AttachmentRemove,
} from '@slotted/react/attachment';
import { Button } from '@slotted/react/button';

const log = { name: 'telematics-export', size: 3_900_000 };
const messages = { noExtension: 'LOG', remove: 'Discard {name}' };

export default function AttachmentMessagesExample() {
  const [kept, setKept] = useState(true);

  function handleDiscard() {
    setKept(false);
  }

  function handleRestore() {
    setKept(true);
  }

  if (!kept) {
    return (
      <Button onClick={handleRestore} size="sm" variant="outline">
        Restore telematics-export
      </Button>
    );
  }

  return (
    <Attachment file={log} messages={messages} onRemove={handleDiscard} orientation="vertical">
      <AttachmentPreview />
      <AttachmentBody>
        <AttachmentLink href="#telematics-export" />
        <AttachmentDetail />
      </AttachmentBody>
      <AttachmentActions>
        <AttachmentRemove />
      </AttachmentActions>
    </Attachment>
  );
}
