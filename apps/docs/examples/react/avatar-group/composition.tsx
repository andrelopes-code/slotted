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
              <Avatar
                name="Priya Raman"
                src="https://api.dicebear.com/11.x/lorelei/svg?seed=Priya%20Raman&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              />
              <Avatar
                name="Samuel Okafor"
                src="https://api.dicebear.com/11.x/lorelei/svg?seed=Samuel%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              />
              <Avatar
                name="Elena Rossi"
                src="https://api.dicebear.com/11.x/lorelei/svg?seed=Elena%20Rossi&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              />
            </AvatarGroup>
          </Stack>
          <Stack gap={2}>
            <Text size="sm" tone="muted">
              Watching
            </Text>
            <AvatarGroup aria-label="Watchers" max={4} size="sm">
              <Avatar
                name="Maria Chen"
                src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              />
              <Avatar
                name="Tomas Reyes"
                src="https://api.dicebear.com/11.x/lorelei/svg?seed=Tomas%20Reyes&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              />
              <Avatar
                name="Jonas Weber"
                src="https://api.dicebear.com/11.x/lorelei/svg?seed=Jonas%20Weber&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              />
              <Avatar
                name="Marta Okafor"
                src="https://api.dicebear.com/11.x/lorelei/svg?seed=Marta%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              />
              <Avatar
                name="Kenji Mori"
                src="https://api.dicebear.com/11.x/lorelei/svg?seed=Kenji%20Mori&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              />
              <Avatar
                name="Dana Whitfield"
                src="https://api.dicebear.com/11.x/lorelei/svg?seed=Dana%20Whitfield&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              />
            </AvatarGroup>
          </Stack>
        </Stack>
      </CardBody>
    </Card>
  );
}
