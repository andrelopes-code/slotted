import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';

export default function AvatarGroupIdentity() {
  return (
    <AvatarGroup aria-label="Dock 4 crew" variant="solid" max={false}>
      <Avatar name="Maria Chen" tone="accent" />
      <Avatar name="Tomas Reyes" tone="info" />
      <Avatar name="Priya Raman" tone="success" />
      <Avatar name="Samuel Okafor" tone="warning" />
      <Avatar name="Dock 4 inbound" initials="D4" shape="square" tone="secondary" />
    </AvatarGroup>
  );
}
