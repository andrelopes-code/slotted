import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function AvatarGroupLimit() {
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          max 3 of 6
        </Text>
        <AvatarGroup aria-label="Inbound shift, limit of 3" max={3}>
          <Avatar
            name="Maria Chen"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Tomas Reyes"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Tomas%20Reyes&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Priya Raman"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Priya%20Raman&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Samuel Okafor"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Samuel%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Jonas Weber"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Jonas%20Weber&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Elena Rossi"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Elena%20Rossi&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
        </AvatarGroup>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          max 4 of 4
        </Text>
        <AvatarGroup aria-label="Returns desk, limit of 4" max={4}>
          <Avatar
            name="Maria Chen"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Tomas Reyes"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Tomas%20Reyes&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Priya Raman"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Priya%20Raman&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Samuel Okafor"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Samuel%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
        </AvatarGroup>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          max false
        </Text>
        <AvatarGroup aria-label="Inbound shift, no limit" max={false}>
          <Avatar
            name="Maria Chen"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Tomas Reyes"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Tomas%20Reyes&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Priya Raman"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Priya%20Raman&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Samuel Okafor"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Samuel%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Jonas Weber"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Jonas%20Weber&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
          <Avatar
            name="Elena Rossi"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Elena%20Rossi&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
        </AvatarGroup>
      </Stack>
    </Stack>
  );
}
