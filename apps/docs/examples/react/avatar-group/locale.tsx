import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function AvatarGroupLocale() {
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          en
        </Text>
        <AvatarGroup aria-label="Employees" total={1240} overflowLabel="1,236 more employees">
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
          de-DE
        </Text>
        <AvatarGroup
          aria-label="Employees, German digits"
          locale="de-DE"
          total={1240}
          overflowLabel="1,236 more employees"
        >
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
    </Stack>
  );
}
