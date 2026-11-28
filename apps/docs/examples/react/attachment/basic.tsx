import {
  Attachment,
  AttachmentBody,
  AttachmentDetail,
  AttachmentLink,
  AttachmentPreview,
} from '@slotted/react/attachment';

const claim = { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000 };

export default function AttachmentBasicExample() {
  return (
    <Attachment file={claim}>
      <AttachmentPreview />
      <AttachmentBody>
        <AttachmentLink href="#claim-form" />
        <AttachmentDetail />
      </AttachmentBody>
    </Attachment>
  );
}
