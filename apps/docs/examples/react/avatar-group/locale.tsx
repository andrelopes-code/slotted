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
          <Avatar name="Maria Chen" />
          <Avatar name="Tomas Reyes" />
          <Avatar name="Priya Raman" />
          <Avatar name="Samuel Okafor" />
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
          <Avatar name="Maria Chen" />
          <Avatar name="Tomas Reyes" />
          <Avatar name="Priya Raman" />
          <Avatar name="Samuel Okafor" />
        </AvatarGroup>
      </Stack>
    </Stack>
  );
}
