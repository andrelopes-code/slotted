import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';

export default function AvatarGroupOverflow() {
  return (
    <AvatarGroup aria-label="Warehouse team">
      <Avatar name="Maria Chen" />
      <Avatar name="Tomas Reyes" />
      <Avatar name="Priya Raman" />
      <Avatar name="Samuel Okafor" />
      <Avatar name="Jonas Weber" />
      <Avatar name="Elena Rossi" />
      <Avatar name="Marta Okafor" />
      <Avatar name="Kenji Mori" />
    </AvatarGroup>
  );
}
