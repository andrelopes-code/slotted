import {
  Attachment,
  AttachmentBody,
  AttachmentDetail,
  AttachmentLink,
  AttachmentPreview,
} from '@slotted/react/attachment';
import { Stack } from '@slotted/react/stack';

const small = { name: 'delivery-note-4821.pdf', type: 'application/pdf', size: 96_000 };
const medium = { name: 'delivery-note-4822.pdf', type: 'application/pdf', size: 102_000 };
const large = { name: 'delivery-note-4823.pdf', type: 'application/pdf', size: 118_000 };

export default function AttachmentSizesExample() {
  return (
    <Stack gap={3}>
      <Attachment file={small} size="sm">
        <AttachmentPreview />
        <AttachmentBody>
          <AttachmentLink href="#delivery-note-4821" />
          <AttachmentDetail />
        </AttachmentBody>
      </Attachment>
      <Attachment file={medium} size="md">
        <AttachmentPreview />
        <AttachmentBody>
          <AttachmentLink href="#delivery-note-4822" />
          <AttachmentDetail />
        </AttachmentBody>
      </Attachment>
      <Attachment file={large} size="lg">
        <AttachmentPreview />
        <AttachmentBody>
          <AttachmentLink href="#delivery-note-4823" />
          <AttachmentDetail />
        </AttachmentBody>
      </Attachment>
    </Stack>
  );
}
