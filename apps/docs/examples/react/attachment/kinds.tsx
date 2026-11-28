import {
  Attachment,
  AttachmentBody,
  AttachmentDetail,
  AttachmentFilename,
  AttachmentGroup,
  AttachmentPreview,
} from '@slotted/react/attachment';

const files = [
  { name: 'claim-form.pdf', kind: 'pdf' },
  { name: 'incident-report.docx', kind: 'document' },
  { name: 'repair-estimate.xlsx', kind: 'spreadsheet' },
  { name: 'quarterly-review.pptx', kind: 'presentation' },
  { name: 'rear-bumper.jpg', kind: 'image' },
  { name: 'dashcam-clip.mp4', kind: 'video' },
  { name: 'driver-statement.mp3', kind: 'audio' },
  { name: 'photo-batch.zip', kind: 'archive' },
  { name: 'telematics-export', kind: 'other' },
];

export default function AttachmentKindsExample() {
  return (
    <AttachmentGroup aria-label="One file of each kind" layout="grid" size="sm">
      {files.map((file) => (
        <Attachment file={file} key={file.name}>
          <AttachmentPreview />
          <AttachmentBody>
            <AttachmentFilename />
            <AttachmentDetail>{file.kind}</AttachmentDetail>
          </AttachmentBody>
        </Attachment>
      ))}
    </AttachmentGroup>
  );
}
