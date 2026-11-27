import { useState } from 'react';

import { Grid } from '@slotted/react/grid';
import { Image } from '@slotted/react/image';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const WAREHOUSE =
  'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27480%27 height=%27360%27 viewBox=%270 0 480 360%27%3E%3Crect width=%27480%27 height=%27360%27 fill=%27%23bfdbfe%27/%3E%3Ccircle cx=%27410%27 cy=%2762%27 r=%2728%27 fill=%27%23fde68a%27/%3E%3Crect y=%27235%27 width=%27480%27 height=%27125%27 fill=%27%2394a3b8%27/%3E%3Cpolygon points=%2750,120 210,76 370,120%27 fill=%27%23dbeafe%27/%3E%3Crect x=%2760%27 y=%27120%27 width=%27300%27 height=%27130%27 fill=%27%231e3a5f%27/%3E%3Crect x=%2790%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27180%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27270%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27376%27 y=%27186%27 width=%2764%27 height=%2764%27 fill=%27%23f1f5f9%27/%3E%3Crect x=%27440%27 y=%27206%27 width=%2728%27 height=%2744%27 fill=%27%23f59e0b%27/%3E%3Ccircle cx=%27394%27 cy=%27252%27 r=%2710%27 fill=%27%230f172a%27/%3E%3Ccircle cx=%27454%27 cy=%27252%27 r=%2710%27 fill=%27%230f172a%27/%3E%3C/svg%3E';

export default function ImageInteractiveExample() {
  const [pressed, setPressed] = useState(0);

  function handlePress() {
    setPressed((count) => count + 1);
  }

  return (
    <Grid columns={2} gap={4}>
      <Stack gap={2}>
        <Image
          alt="Open the Rotterdam warehouse page"
          ratio="square"
          render={(props) => <a {...props} href="#rotterdam-warehouse" />}
          src={WAREHOUSE}
        />
        <Text size="sm" tone="muted">
          A link
        </Text>
      </Stack>

      <Stack gap={2}>
        <Image
          alt="Enlarge the photo of dock 4"
          ratio="square"
          render={(props) => <button {...props} onClick={handlePress} type="button" />}
          src={WAREHOUSE}
        />
        <Text size="sm" tone="muted">{`A button, pressed ${pressed} times`}</Text>
      </Stack>
    </Grid>
  );
}
