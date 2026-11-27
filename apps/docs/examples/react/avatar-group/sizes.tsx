import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function AvatarGroupSizes() {
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          xs
        </Text>
        <AvatarGroup aria-label="Carrier contacts, xs" size="xs" max={4}>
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
          sm
        </Text>
        <AvatarGroup aria-label="Carrier contacts, sm" size="sm" max={4}>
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
          md
        </Text>
        <AvatarGroup aria-label="Carrier contacts, md" size="md" max={4}>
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
          lg
        </Text>
        <AvatarGroup aria-label="Carrier contacts, lg" size="lg" max={4}>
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
          xl
        </Text>
        <AvatarGroup aria-label="Carrier contacts, xl" size="xl" max={4}>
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
