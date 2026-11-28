import {
  Attachment,
  AttachmentBody,
  AttachmentDetail,
  AttachmentGroup,
  AttachmentLink,
  AttachmentPreview,
} from '@slotted/react/attachment';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const files = [
  { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000 },
  { name: 'repair-estimate.xlsx', size: 86_000 },
  { name: 'rear-bumper.jpg', type: 'image/jpeg', size: 2_480_000 },
  { name: 'inspection-notes.docx', size: 54_000 },
  { name: 'tow-invoice.pdf', type: 'application/pdf', size: 131_000 },
];

const layouts = [
  { layout: 'list', label: 'Files as a list' },
  { layout: 'grid', label: 'Files as a grid' },
  { layout: 'strip', label: 'Files as a strip' },
] as const;

export default function AttachmentLayoutExample() {
  return (
    <Stack gap={6}>
      {layouts.map(({ layout, label }) => (
        <Stack gap={2} key={layout}>
          <Text size="sm" tone="muted">
            {label}
          </Text>
          <AttachmentGroup aria-label={label} layout={layout} size="sm">
            {files.map((file) => (
              <Attachment file={file} key={file.name}>
                <AttachmentPreview />
                <AttachmentBody>
                  <AttachmentLink href="#files" />
                  <AttachmentDetail />
                </AttachmentBody>
              </Attachment>
            ))}
          </AttachmentGroup>
        </Stack>
      ))}
    </Stack>
  );
}
