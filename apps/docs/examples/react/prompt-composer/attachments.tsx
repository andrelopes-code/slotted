import { useState } from 'react';

import {
  Attachment,
  AttachmentActions,
  AttachmentBody,
  AttachmentDetail,
  AttachmentFilename,
  AttachmentGroup,
  AttachmentPreview,
  AttachmentRemove,
} from '@slotted/react/attachment';
import {
  PromptComposer,
  PromptComposerAttach,
  PromptComposerFooter,
  PromptComposerHeader,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

interface Attached {
  name: string;
  size: number;
  type: string;
}

const receipt: Attached = { name: 'delivery-receipt.pdf', type: 'application/pdf', size: 248_000 };

export default function PromptComposerAttachmentsExample() {
  const [files, setFiles] = useState<Attached[]>([receipt]);
  const [note, setNote] = useState('Images and PDFs up to 5 MB are accepted.');

  return (
    <Stack gap={3}>
      <PromptComposer
        accept="image/*,application/pdf"
        canSubmit={files.length > 0 || undefined}
        maxSize={5_000_000}
        onAttach={(added, { rejected }) => {
          setFiles((list) => [...list, ...added]);
          setNote(
            rejected.length === 0
              ? `${added.length} attached.`
              : `Refused: ${rejected.map((entry) => entry.name).join(', ')}.`,
          );
        }}
        onValueSubmit={() => setFiles([])}
      >
        {files.length > 0 && (
          <PromptComposerHeader>
            <AttachmentGroup aria-label="Attached files" layout="strip" size="sm">
              {files.map((file) => (
                <Attachment
                  file={file}
                  key={file.name}
                  onRemove={() => setFiles((list) => list.filter((entry) => entry !== file))}
                >
                  <AttachmentPreview />
                  <AttachmentBody>
                    <AttachmentFilename />
                    <AttachmentDetail />
                  </AttachmentBody>
                  <AttachmentActions>
                    <AttachmentRemove />
                  </AttachmentActions>
                </Attachment>
              ))}
            </AttachmentGroup>
          </PromptComposerHeader>
        )}

        <PromptComposerInput aria-label="Message" placeholder="Add a note to the files" />
        <PromptComposerFooter>
          <PromptComposerAttach />
          <PromptComposerSubmit />
        </PromptComposerFooter>
      </PromptComposer>

      <Text role="status" size="sm" tone="muted">
        {note}
      </Text>
    </Stack>
  );
}
