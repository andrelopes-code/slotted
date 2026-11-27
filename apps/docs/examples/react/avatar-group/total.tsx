import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';

export default function AvatarGroupTotal() {
  return (
    <AvatarGroup aria-label="Attendees" total={40} overflowLabel="37 more attendees">
      <Avatar name="Maria Chen" />
      <Avatar name="Tomas Reyes" />
      <Avatar name="Priya Raman" />
    </AvatarGroup>
  );
}
