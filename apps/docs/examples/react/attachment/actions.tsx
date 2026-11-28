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

const claim = { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000 };

export default function AttachmentActionsExample() {
  return (
    <Attachment file={claim}>
      <AttachmentPreview />
      <AttachmentBody>
        <AttachmentLink href="#claim-form" />
        <AttachmentDetail />
      </AttachmentBody>
      <AttachmentActions>
        <AttachmentAction
          aria-label="Download claim-form.pdf"
          render={({ disabled, type, ...props }) => <a {...props} download href="#claim-form" />}
        >
          <Icon>
            <Glyph name="download" />
          </Icon>
        </AttachmentAction>
        <AttachmentAction aria-label="Copy link to claim-form.pdf">
          <Icon>
            <Glyph name="copy" />
          </Icon>
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  );
}
