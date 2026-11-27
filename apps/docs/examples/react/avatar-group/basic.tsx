import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';

export default function AvatarGroupBasic() {
  return (
    <AvatarGroup aria-label="Reviewers">
      <Avatar name="Maria Chen" />
      <Avatar name="Tomas Reyes" />
      <Avatar name="Priya Raman" />
      <Avatar name="Samuel Okafor" />
    </AvatarGroup>
  );
}
