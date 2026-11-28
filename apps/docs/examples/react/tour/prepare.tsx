import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Card, CardBody } from '@slotted/react/card';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Tour, type TourStep } from '@slotted/react/tour';
import { Text } from '@slotted/react/typography';

const COLUMNS = ['Order number', 'Carrier', 'Ship date'];

export default function TourPrepare() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const steps: TourStep[] = [
    {
      id: 'columns',
      target: '#tour-prepare-columns',
      title: 'Columns',
      description: 'Choose which columns the order table shows.',
    },
    {
      id: 'menu',
      target: '#tour-prepare-menu',
      title: 'Pick the columns',
      description: 'The list opened for this step.',
      content: 'Drag a column to change its position.',
      prepare: async () => {
        await new Promise<void>((resolve) => setTimeout(resolve, 600));
        setMenuOpen(true);
      },
    },
  ];

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) setMenuOpen(false);
  }

  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <Button id="tour-prepare-columns" tone="secondary" variant="outline">
          Columns
        </Button>
        <Button onClick={() => setOpen(true)}>Start tour</Button>
      </Inline>
      {menuOpen && (
        <div id="tour-prepare-menu">
          <Card>
            <CardBody>
              <Stack gap={2}>
                {COLUMNS.map((column) => (
                  <Text key={column} size="sm">
                    {column}
                  </Text>
                ))}
              </Stack>
            </CardBody>
          </Card>
        </div>
      )}
      <Tour open={open} onOpenChange={handleOpenChange} steps={steps} targetTimeout={500} />
    </Stack>
  );
}
