import { Avatar } from '@slotted/react/avatar';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@slotted/react/hover-card';
import { Inline } from '@slotted/react/inline';
import { PopoverBody } from '@slotted/react/popover';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function HoverCardBasic() {
  return (
    <Text>
      The pricing table is ready for review. Ask{' '}
      <HoverCard>
        <HoverCardTrigger href="/people/nancy.davolio">@nancy.davolio</HoverCardTrigger>
        <HoverCardContent>
          <PopoverBody>
            <Inline align="center" gap={3}>
              <Avatar
                name="Nancy Davolio"
                src="https://api.dicebear.com/11.x/lorelei/svg?seed=Nancy%20Davolio&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              />
              <Stack gap={1}>
                <Text weight="semibold">Nancy Davolio</Text>
                <Text size="sm" tone="muted">
                  Sales Representative, Seattle
                </Text>
              </Stack>
            </Inline>
          </PopoverBody>
        </HoverCardContent>
      </HoverCard>{' '}
      about the carrier rates.
    </Text>
  );
}
