import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const SHIPMENTS = [
  'SH-20418 · Rotterdam · In transit',
  'SH-20419 · Hamburg · Loading',
  'SH-20420 · Antwerp · Delivered',
  'SH-20421 · Lyon · In transit',
  'SH-20422 · Milan · Held at customs',
  'SH-20423 · Madrid · Loading',
  'SH-20424 · Lisbon · In transit',
  'SH-20425 · Porto · Delivered',
];

export default function ScrollAreaMaximum() {
  const [count, setCount] = useState(2);
  const [overflowing, setOverflowing] = useState(false);

  return (
    <Stack gap={3}>
      <Inline gap={2}>
        <Button
          disabled={count === SHIPMENTS.length}
          onClick={() => {
            setCount(count + 1);
          }}
          variant="outline"
        >
          Add shipment
        </Button>
        <Button
          disabled={count === 1}
          onClick={() => {
            setCount(count - 1);
          }}
          variant="outline"
        >
          Remove shipment
        </Button>
      </Inline>

      <ScrollArea
        maxBlockSize="5.5rem"
        messages={{ label: 'Open shipments' }}
        onOverflowChange={(state) => {
          setOverflowing(state.block.overflowing);
        }}
      >
        <ScrollArea.Content>
          <Stack gap={1}>
            {SHIPMENTS.slice(0, count).map((line) => (
              <Text key={line} size="sm">
                {line}
              </Text>
            ))}
          </Stack>
        </ScrollArea.Content>
      </ScrollArea>

      <Text size="sm" tone="muted">
        {count} shipments · {overflowing ? 'scrolls' : 'fits'}
      </Text>
    </Stack>
  );
}
