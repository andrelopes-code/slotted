import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';

export default function AvatarGroupLinks() {
  return (
    <AvatarGroup aria-label="Assignees" size="lg" max={false}>
      <Avatar
        name="Maria Chen"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        render={(props) => <a {...props} href="#maria-chen" />}
      />
      <Avatar
        name="Tomas Reyes"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Tomas%20Reyes&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        render={(props) => <button {...props} type="button" />}
      />
      <Avatar
        name="Priya Raman"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Priya%20Raman&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        render={(props) => <a {...props} href="#priya-raman" />}
      />
      <Avatar
        disabled
        name="Samuel Okafor"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Samuel%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        render={(props) => <button {...props} disabled type="button" />}
      />
    </AvatarGroup>
  );
}
