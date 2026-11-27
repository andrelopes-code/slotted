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
          <Avatar name="Maria Chen" />
          <Avatar name="Tomas Reyes" />
          <Avatar name="Priya Raman" />
          <Avatar name="Samuel Okafor" />
          <Avatar name="Jonas Weber" />
          <Avatar name="Elena Rossi" />
        </AvatarGroup>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          max 4 of 4
        </Text>
        <AvatarGroup aria-label="Returns desk, limit of 4" max={4}>
          <Avatar name="Maria Chen" />
          <Avatar name="Tomas Reyes" />
          <Avatar name="Priya Raman" />
          <Avatar name="Samuel Okafor" />
        </AvatarGroup>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          max false
        </Text>
        <AvatarGroup aria-label="Inbound shift, no limit" max={false}>
          <Avatar name="Maria Chen" />
          <Avatar name="Tomas Reyes" />
          <Avatar name="Priya Raman" />
          <Avatar name="Samuel Okafor" />
          <Avatar name="Jonas Weber" />
          <Avatar name="Elena Rossi" />
        </AvatarGroup>
      </Stack>
    </Stack>
  );
}
