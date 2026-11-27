import { useRef, useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { ScrollArea, type ScrollAreaHandle } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const AISLES = [
  'Aisle 01 · 120 locations',
  'Aisle 02 · 96 locations',
  'Aisle 03 · 144 locations',
  'Aisle 04 · 88 locations',
  'Aisle 05 · 120 locations',
  'Aisle 06 · 72 locations',
  'Aisle 07 · 110 locations',
  'Aisle 08 · 64 locations',
  'Aisle 09 · 132 locations',
  'Aisle 10 · 96 locations',
  'Aisle 11 · 80 locations',
  'Aisle 12 · 104 locations',
];

const TARGET = 8;

export default function ScrollAreaHandleExample() {
  const area = useRef<ScrollAreaHandle>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const [block, setBlock] = useState(0);

  return (
    <Stack gap={3}>
      <Inline gap={2}>
        <Button
          onClick={() => {
            area.current?.scrollToEdge('block-end');
          }}
          variant="outline"
        >
          To the end
        </Button>
        <Button
          onClick={() => {
            area.current?.scrollToEdge('block-start');
          }}
          variant="outline"
        >
          To the start
        </Button>
        <Button
          onClick={() => {
            const row = rows.current[TARGET];
            if (row) area.current?.reveal(row);
          }}
          variant="outline"
        >
          Reveal aisle 09
        </Button>
      </Inline>

      <ScrollArea
        maxBlockSize="7rem"
        messages={{ label: 'Count schedule' }}
        onScrollChange={(position) => {
          setBlock(Math.round(position.block));
        }}
        ref={area}
        render={(props) => <section {...props} />}
      >
        <ScrollArea.Content>
          <Stack gap={1}>
            {AISLES.map((aisle, index) => (
              <div
                key={aisle}
                ref={(node) => {
                  rows.current[index] = node;
                }}
              >
                <Text size="sm">{aisle}</Text>
              </div>
            ))}
          </Stack>
        </ScrollArea.Content>
      </ScrollArea>

      <Text size="sm" tone="muted">
        Scrolled {block}px from the start
      </Text>
    </Stack>
  );
}
