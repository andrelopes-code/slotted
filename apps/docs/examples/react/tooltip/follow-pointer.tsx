import { Meter } from '@slotted/react/meter';
import { Stack } from '@slotted/react/stack';
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipLayer,
  TooltipTrigger,
} from '@slotted/react/tooltip';
import { Text } from '@slotted/react/typography';

const DOCKS = [
  { label: 'Dock 1, Rotterdam', value: 82, booked: '41 of 50 slots booked' },
  { label: 'Dock 2, Rotterdam', value: 46, booked: '23 of 50 slots booked' },
  { label: 'Dock 3, Antwerp', value: 94, booked: '47 of 50 slots booked' },
];

export default function TooltipFollowPointer() {
  return (
    <Stack gap={4}>
      {DOCKS.map((dock) => (
        <Stack gap={1} key={dock.label}>
          <Text size="sm">{dock.label}</Text>
          <Tooltip followPointer="x">
            <TooltipTrigger
              render={(props) => (
                <Meter {...props} aria-label={dock.label} tabIndex={0} value={dock.value} />
              )}
            />
            <TooltipLayer>
              <TooltipContent>{dock.booked}</TooltipContent>
              <TooltipArrow />
            </TooltipLayer>
          </Tooltip>
        </Stack>
      ))}
    </Stack>
  );
}
