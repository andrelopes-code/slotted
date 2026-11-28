import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentBody,
  AttachmentDetail,
  AttachmentLink,
  AttachmentMessage,
  AttachmentPreview,
  AttachmentProgress,
  AttachmentTrigger,
} from '@slotted/react/attachment';
import { Glyph, Icon } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';

const oversized = { name: 'rear-bumper.jpg', type: 'image/jpeg', size: 9_400_000 };
const sending = { name: 'repair-estimate.xlsx', size: 86_000 };
const scanning = { name: 'dashcam-clip.mp4', type: 'video/mp4', size: 48_200_000 };
const archived = { name: 'claim-form-2023.pdf', type: 'application/pdf', size: 231_000 };

export default function AttachmentStatesExample() {
  return (
    <Stack gap={3}>
      <Attachment file={oversized} invalid>
        <AttachmentPreview />
        <AttachmentBody>
          <AttachmentLink href="#rear-bumper" />
          <AttachmentDetail />
        </AttachmentBody>
        <AttachmentMessage>The file is larger than the 8 MB limit.</AttachmentMessage>
      </Attachment>
      <Attachment file={sending} loading>
        <AttachmentPreview />
        <AttachmentBody>
          <AttachmentTrigger />
          <AttachmentDetail>Uploading · 64%</AttachmentDetail>
        </AttachmentBody>
        <AttachmentProgress value={64} />
      </Attachment>
      <Attachment file={scanning} loading>
        <AttachmentPreview />
        <AttachmentBody>
          <AttachmentTrigger />
          <AttachmentDetail>Scanning for malware</AttachmentDetail>
        </AttachmentBody>
        <AttachmentProgress />
      </Attachment>
      <Attachment file={archived} disabled>
        <AttachmentPreview />
        <AttachmentBody>
          <AttachmentLink href="#claim-form-2023" />
          <AttachmentDetail>Archived</AttachmentDetail>
        </AttachmentBody>
        <AttachmentActions>
          <AttachmentAction aria-label="Copy link to claim-form-2023.pdf">
            <Icon>
              <Glyph name="copy" />
            </Icon>
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </Stack>
  );
}
