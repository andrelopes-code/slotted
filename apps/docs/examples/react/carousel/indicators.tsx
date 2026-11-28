import {
  Carousel,
  CarouselControls,
  CarouselCounter,
  CarouselIndicators,
  CarouselSlide,
  CarouselViewport,
} from '@slotted/react/carousel';
import { Card, CardBody } from '@slotted/react/card';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const ZONES = [
  'Ambient',
  'Chilled',
  'Frozen',
  'Bulk',
  'Pick face',
  'Returns',
  'Hazmat',
  'Quarantine',
  'Overflow',
  'Mezzanine',
];

const ROWS = [
  { label: 'variant="dots"', name: 'Zones, dots', variant: 'dots', zones: ZONES.slice(0, 5) },
  { label: 'variant="line"', name: 'Zones, line', variant: 'line', zones: ZONES.slice(0, 5) },
  { label: 'variant="dots", ten pages', name: 'All zones, dots', variant: 'dots', zones: ZONES },
] as const;

export default function CarouselIndicatorsExample() {
  return (
    <Stack gap={6}>
      {ROWS.map((row) => (
        <Stack key={row.name} gap={2}>
          <Text size="sm" tone="muted">
            {row.label}
          </Text>
          <Carousel aria-label={row.name}>
            <CarouselViewport>
              {row.zones.map((zone) => (
                <CarouselSlide key={zone}>
                  <Card>
                    <CardBody>
                      <Heading level={2} size="sm">
                        {zone}
                      </Heading>
                    </CardBody>
                  </Card>
                </CarouselSlide>
              ))}
            </CarouselViewport>
            <CarouselControls>
              <CarouselIndicators variant={row.variant} />
              <CarouselCounter />
            </CarouselControls>
          </Carousel>
        </Stack>
      ))}
    </Stack>
  );
}
