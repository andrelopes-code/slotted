import { Avatar } from '@slotted/react/avatar';
import { AvatarGroup } from '@slotted/react/avatar-group';
import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function AvatarGroupComposition() {
  return (
    <Card>
      <CardHeader>
        <Heading level={3} size="md">
          PO-4821 Pallet racking
        </Heading>
        <Text size="sm" tone="muted">
          Awaiting approval from Finance and Operations.
        </Text>
      </CardHeader>
      <CardBody>
        <Stack gap={4}>
          <Stack gap={2}>
            <Text size="sm" tone="muted">
              Approvers
            </Text>
            <AvatarGroup aria-label="Approvers" size="sm">
              <Avatar name="Priya Raman" />
              <Avatar name="Samuel Okafor" />
              <Avatar name="Elena Rossi" />
            </AvatarGroup>
          </Stack>
          <Stack gap={2}>
            <Text size="sm" tone="muted">
              Watching
            </Text>
            <AvatarGroup aria-label="Watchers" max={4} size="sm">
              <Avatar name="Maria Chen" />
              <Avatar name="Tomas Reyes" />
              <Avatar name="Jonas Weber" />
              <Avatar name="Marta Okafor" />
              <Avatar name="Kenji Mori" />
              <Avatar name="Dana Whitfield" />
            </AvatarGroup>
          </Stack>
        </Stack>
      </CardBody>
    </Card>
  );
}
