import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function AvatarGroupAppearance() {
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          circle, soft
        </Text>
        <AvatarGroup aria-label="Approvers, circle soft" shape="circle" variant="soft" max={4}>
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
          circle, solid
        </Text>
        <AvatarGroup aria-label="Approvers, circle solid" shape="circle" variant="solid" max={4}>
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
          square, soft
        </Text>
        <AvatarGroup aria-label="Approvers, square soft" shape="square" variant="soft" max={4}>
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
          square, solid
        </Text>
        <AvatarGroup aria-label="Approvers, square solid" shape="square" variant="solid" max={4}>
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
