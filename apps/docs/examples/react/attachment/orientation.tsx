import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentBody,
  AttachmentDetail,
  AttachmentLink,
  AttachmentPreview,
} from '@slotted/react/attachment';
import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';

const photo = { name: 'rear-bumper.jpg', type: 'image/jpeg', size: 2_480_000 };
const report = { name: 'inspection-report.pdf', type: 'application/pdf', size: 412_000 };
const thumbnail =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%230f766e'/%3E%3C/svg%3E";

export default function AttachmentOrientationExample() {
  return (
    <Inline gap={4}>
      <Attachment file={photo} orientation="vertical">
        <AttachmentPreview src={thumbnail} />
        <AttachmentBody>
          <AttachmentLink href="#rear-bumper" />
          <AttachmentDetail />
        </AttachmentBody>
        <AttachmentActions>
          <AttachmentAction aria-label="Copy link to rear-bumper.jpg">
            <Icon>
              <Glyph name="copy" />
            </Icon>
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment file={report} orientation="vertical">
        <AttachmentPreview />
        <AttachmentBody>
          <AttachmentLink href="#inspection-report" />
          <AttachmentDetail />
        </AttachmentBody>
      </Attachment>
    </Inline>
  );
}
