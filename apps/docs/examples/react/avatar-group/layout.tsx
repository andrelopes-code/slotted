import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function AvatarGroupLayout() {
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          stack
        </Text>
        <AvatarGroup aria-label="Reviewers, stacked" layout="stack" max={false}>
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
          spread
        </Text>
        <AvatarGroup aria-label="Reviewers, spread" layout="spread" max={false}>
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
