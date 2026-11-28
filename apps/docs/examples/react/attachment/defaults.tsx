import {
  Attachment,
  AttachmentBody,
  AttachmentDefaultsProvider,
  AttachmentDetail,
  AttachmentGroup,
  AttachmentLink,
  AttachmentPreview,
} from '@slotted/react/attachment';

const files = [
  {
    name: 'rear-bumper.jpg',
    type: 'image/jpeg',
    size: 2_480_000,
    thumbnail:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%230f766e'/%3E%3C/svg%3E",
  },
  {
    name: 'front-quarter.jpg',
    type: 'image/jpeg',
    size: 2_130_000,
    thumbnail:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%231e3a8a'/%3E%3C/svg%3E",
  },
  { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000, thumbnail: undefined },
];

export default function AttachmentDefaultsExample() {
  return (
    <AttachmentDefaultsProvider layout="grid" orientation="vertical" size="sm">
      <AttachmentGroup aria-label="Photos and documents of claim 4821">
        {files.map((file) => (
          <Attachment file={file} key={file.name}>
            <AttachmentPreview src={file.thumbnail} />
            <AttachmentBody>
              <AttachmentLink href="#files" />
              <AttachmentDetail />
            </AttachmentBody>
          </Attachment>
        ))}
      </AttachmentGroup>
    </AttachmentDefaultsProvider>
  );
}
