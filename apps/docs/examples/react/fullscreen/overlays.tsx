import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Fullscreen, FullscreenTrigger } from '@slotted/react/fullscreen';
import { Inline } from '@slotted/react/inline';
import {
  Select,
  SelectContent,
  SelectItem,
  type SelectOption,
  SelectTrigger,
  SelectValue,
} from '@slotted/react/select';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const PERIODS: SelectOption[] = [
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: 'ytd', label: 'Year to date' },
];

export default function FullscreenOverlaysExample() {
  return (
    <Fullscreen>
      <Card>
        <CardHeader>
          <Inline align="center" justify="between">
            <Heading level={2} size="md">
              Open purchase orders
            </Heading>
            <FullscreenTrigger />
          </Inline>
        </CardHeader>
        <CardBody>
          <Stack gap={3}>
            <Select defaultValue="90d" items={PERIODS}>
              <SelectTrigger aria-label="Period">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PERIODS.map((period) => (
                  <SelectItem key={period.value} value={period.value}>
                    {period.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Text>38 orders waiting for a delivery date.</Text>
          </Stack>
        </CardBody>
      </Card>
    </Fullscreen>
  );
}
