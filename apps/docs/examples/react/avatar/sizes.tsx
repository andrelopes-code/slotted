import { Avatar } from '@slotted/react/avatar';
import { Inline } from '@slotted/react/inline';

export default function AvatarSizes() {
  return (
    <Inline align="center" gap={4}>
      <Avatar
        name="Maria Chen"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        size="xs"
      />
      <Avatar
        name="Maria Chen"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        size="sm"
      />
      <Avatar
        name="Maria Chen"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        size="md"
      />
      <Avatar
        name="Maria Chen"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        size="lg"
      />
      <Avatar
        name="Maria Chen"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        size="xl"
      />
    </Inline>
  );
}
