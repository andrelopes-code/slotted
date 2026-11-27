import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';

export default function AvatarGroupLinks() {
  return (
    <AvatarGroup aria-label="Assignees" size="lg" max={false}>
      <Avatar name="Maria Chen" render={(props) => <a {...props} href="#maria-chen" />} />
      <Avatar name="Tomas Reyes" render={(props) => <button {...props} type="button" />} />
      <Avatar name="Priya Raman" render={(props) => <a {...props} href="#priya-raman" />} />
      <Avatar
        disabled
        name="Samuel Okafor"
        render={(props) => <button {...props} disabled type="button" />}
      />
    </AvatarGroup>
  );
}
