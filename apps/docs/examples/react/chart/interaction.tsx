import { useState } from 'react';

import { Chart } from '@slotted/react/chart';
import type { ChartPoint, ChartRange, ChartZoom } from '@slotted/react/chart';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const daily = [
  { day: 'Mar 2', sessions: 1840 },
  { day: 'Mar 3', sessions: 1920 },
  { day: 'Mar 4', sessions: 2105 },
  { day: 'Mar 5', sessions: 1980 },
  { day: 'Mar 6', sessions: 2210 },
  { day: 'Mar 9', sessions: 2480 },
  { day: 'Mar 10', sessions: 2390 },
  { day: 'Mar 11', sessions: 2310 },
  { day: 'Mar 12', sessions: 2560 },
  { day: 'Mar 13', sessions: 2680 },
  { day: 'Mar 16', sessions: 2740 },
  { day: 'Mar 17', sessions: 2620 },
];

export default function ChartInteractionExample() {
  const [selection, setSelection] = useState<ChartPoint | null>(null);
  const [range, setRange] = useState<ChartRange | null>(null);
  const [zoom, setZoom] = useState<ChartZoom>({ start: 0, end: 1 });

  return (
    <Stack gap={3}>
      <Chart
        data={daily}
        onRangeChange={setRange}
        onSelectionChange={setSelection}
        onZoomChange={setZoom}
        range={range}
        rangeSelectable
        selectable
        selection={selection}
        series={[{ kind: 'area', field: 'sessions', label: 'Sessions' }]}
        title="Daily sessions"
        x={{ field: 'day' }}
        zoom={zoom}
        zoomable
      />

      <Text size="sm" tone="muted">
        Point: {selection ? selection.key : 'none'}. Range:{' '}
        {range ? `${range.from} to ${range.to}` : 'none'}. Visible: {Math.round(zoom.start * 100)}%
        to {Math.round(zoom.end * 100)}%.
      </Text>
    </Stack>
  );
}
