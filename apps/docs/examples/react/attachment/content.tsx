import {
  Attachment,
  AttachmentBody,
  AttachmentDetail,
  AttachmentFilename,
  AttachmentLink,
  AttachmentPreview,
} from '@slotted/react/attachment';
import { Stack } from '@slotted/react/stack';

const report = {
  name: 'quarterly-loss-adjustment-report-consolidated-final-v7-signed.pdf',
  type: 'application/pdf',
  size: 1_820_000,
};
const telematics = { name: 'telematics-export' };
const notes = { name: 'inspection-notes.docx', size: 54_000 };

export default function AttachmentContentExample() {
  return (
    <Stack gap={3}>
      <Attachment file={report}>
        <AttachmentPreview />
        <AttachmentBody>
          <AttachmentLink href="#quarterly-report" />
          <AttachmentDetail />
        </AttachmentBody>
      </Attachment>
      <Attachment file={telematics}>
        <AttachmentBody>
          <AttachmentFilename />
          <AttachmentDetail>No preview available</AttachmentDetail>
        </AttachmentBody>
      </Attachment>
      <Attachment file={notes}>
        <AttachmentPreview />
        <AttachmentBody>
          <AttachmentLink href="#inspection-notes" />
          <AttachmentDetail>Added by Priya Nair on 14 March</AttachmentDetail>
        </AttachmentBody>
      </Attachment>
    </Stack>
  );
}
