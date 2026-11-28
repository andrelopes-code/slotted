import {
  Carousel,
  CarouselControls,
  CarouselIndicators,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  CarouselViewport,
} from '@slotted/react/carousel';
import { Badge } from '@slotted/react/badge';
import { Card, CardBody } from '@slotted/react/card';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const DOCKS = [
  { name: 'Dock 1', status: 'Loading', tone: 'info' },
  { name: 'Dock 2', status: 'Free', tone: 'success' },
  { name: 'Dock 3', status: 'Maintenance', tone: 'warning' },
  { name: 'Dock 4', status: 'Blocked', tone: 'danger' },
  { name: 'Dock 5', status: 'Free', tone: 'success' },
  { name: 'Dock 6', status: 'Unloading', tone: 'info' },
] as const;

const ALIGNMENTS = ['start', 'center'] as const;

export default function CarouselAlignExample() {
  return (
    <Stack gap={6}>
      {ALIGNMENTS.map((align) => (
        <Stack key={align} gap={2}>
          <Text size="sm" tone="muted">
            align="{align}"
          </Text>
          <Carousel align={align} aria-label={`Docks, aligned to the ${align}`} slidesPerView={3}>
            <CarouselViewport>
              {DOCKS.map((dock) => (
                <CarouselSlide key={dock.name}>
                  <Card>
                    <CardBody>
                      <Heading level={2} size="sm">
                        {dock.name}
                      </Heading>
                      <Badge tone={dock.tone}>{dock.status}</Badge>
                    </CardBody>
                  </Card>
                </CarouselSlide>
              ))}
            </CarouselViewport>
            <CarouselPrevious />
            <CarouselNext />
            <CarouselControls>
              <CarouselIndicators />
            </CarouselControls>
          </Carousel>
        </Stack>
      ))}
    </Stack>
  );
}
