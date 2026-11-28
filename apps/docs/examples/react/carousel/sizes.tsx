import {
  Carousel,
  CarouselControls,
  CarouselIndicators,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  CarouselViewport,
} from '@slotted/react/carousel';
import { Card, CardBody } from '@slotted/react/card';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const NOTICES = [
  {
    title: 'Carrier cutoff moved',
    body: 'The Antwerp pickup now leaves at 16:30 instead of 18:00.',
  },
  { title: 'Cycle count, aisle 14', body: 'Counts start Monday at 06:00 and close by noon.' },
  { title: 'Dock 3 maintenance', body: 'The dock leveler is out of service until Thursday.' },
  {
    title: 'Peak season hires',
    body: 'Twelve temporary pickers join the night shift on 3 November.',
  },
];

const SIZES = ['sm', 'md', 'lg'] as const;

export default function CarouselSizesExample() {
  return (
    <Stack gap={6}>
      {SIZES.map((size) => (
        <Stack key={size} gap={2}>
          <Text size="sm" tone="muted">
            size="{size}"
          </Text>
          <Carousel aria-label={`Notices, size ${size}`} size={size}>
            <CarouselViewport>
              {NOTICES.slice(0, 3).map((notice) => (
                <CarouselSlide key={notice.title}>
                  <Card>
                    <CardBody>
                      <Heading level={2} size="sm">
                        {notice.title}
                      </Heading>
                    </CardBody>
                  </Card>
                </CarouselSlide>
              ))}
            </CarouselViewport>
            <CarouselControls>
              <CarouselPrevious />
              <CarouselIndicators />
              <CarouselNext />
            </CarouselControls>
          </Carousel>
        </Stack>
      ))}
    </Stack>
  );
}
