import { Image } from '@slotted/react/image';
import type { ImageSource } from '@slotted/react/image';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const WAREHOUSE =
  'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27480%27 height=%27360%27 viewBox=%270 0 480 360%27%3E%3Crect width=%27480%27 height=%27360%27 fill=%27%23bfdbfe%27/%3E%3Ccircle cx=%27410%27 cy=%2762%27 r=%2728%27 fill=%27%23fde68a%27/%3E%3Crect y=%27235%27 width=%27480%27 height=%27125%27 fill=%27%2394a3b8%27/%3E%3Cpolygon points=%2750,120 210,76 370,120%27 fill=%27%23dbeafe%27/%3E%3Crect x=%2760%27 y=%27120%27 width=%27300%27 height=%27130%27 fill=%27%231e3a5f%27/%3E%3Crect x=%2790%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27180%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27270%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27376%27 y=%27186%27 width=%2764%27 height=%2764%27 fill=%27%23f1f5f9%27/%3E%3Crect x=%27440%27 y=%27206%27 width=%2728%27 height=%2744%27 fill=%27%23f59e0b%27/%3E%3Ccircle cx=%27394%27 cy=%27252%27 r=%2710%27 fill=%27%230f172a%27/%3E%3Ccircle cx=%27454%27 cy=%27252%27 r=%2710%27 fill=%27%230f172a%27/%3E%3C/svg%3E';

const PALLETS =
  'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27270%27 height=%27480%27 viewBox=%270 0 270 480%27%3E%3Crect width=%27270%27 height=%27480%27 fill=%27%23bfdbfe%27/%3E%3Ccircle cx=%27135%27 cy=%2770%27 r=%2745%27 fill=%27%23fbbf24%27/%3E%3Cpolygon points=%270,300 100,190 190,300%27 fill=%27%2364748b%27/%3E%3Cpolygon points=%2790,300 200,200 270,300%27 fill=%27%23475569%27/%3E%3Crect y=%27300%27 width=%27270%27 height=%27180%27 fill=%27%2394a3b8%27/%3E%3Crect x=%2740%27 y=%27380%27 width=%2780%27 height=%2760%27 fill=%27%23b45309%27/%3E%3Crect x=%27150%27 y=%27360%27 width=%2780%27 height=%2780%27 fill=%27%23d97706%27/%3E%3C/svg%3E';

const HARBOR =
  'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27720%27 height=%27240%27 viewBox=%270 0 720 240%27%3E%3Crect width=%27720%27 height=%27240%27 fill=%27%23bfdbfe%27/%3E%3Crect x=%2770%27 y=%2740%27 width=%27100%27 height=%27200%27 fill=%27%23dc2626%27/%3E%3Crect x=%2740%27 y=%2728%27 width=%27160%27 height=%2728%27 fill=%27%237f1d1d%27/%3E%3Ccircle cx=%27360%27 cy=%2790%27 r=%2750%27 fill=%27%23fbbf24%27/%3E%3Crect x=%27240%27 y=%27170%27 width=%27240%27 height=%2770%27 fill=%27%2316a34a%27/%3E%3Crect x=%27480%27 y=%27150%27 width=%27240%27 height=%2790%27 fill=%27%231e3a5f%27/%3E%3Cpolygon points=%27540,150 680,150 650,106 570,106%27 fill=%27%23f8fafc%27/%3E%3C/svg%3E';

const SOURCES: ImageSource[] = [
  { media: '(max-width: 480px)', srcSet: PALLETS },
  { media: '(min-width: 1200px)', srcSet: HARBOR },
];

export default function ImageSourcesExample() {
  return (
    <Stack gap={2}>
      <Image
        alt="Northwind warehouse in Rotterdam, dock side"
        ratio="landscape"
        sources={SOURCES}
        src={WAREHOUSE}
      />
      <Text size="sm" tone="muted">
        A viewport up to 480 pixels wide shows the pallet area; one from 1200 pixels shows the
        harbor terminal.
      </Text>
    </Stack>
  );
}
