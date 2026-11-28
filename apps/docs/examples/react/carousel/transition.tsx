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

export default function CarouselTransitionExample() {
  return (
    <Stack gap={6}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          transition="slide"
        </Text>
        <Carousel aria-label="Notices that slide" loop transition="slide">
          <CarouselViewport>
            {NOTICES.map((notice) => (
              <CarouselSlide key={notice.title}>
                <Card>
                  <CardBody>
                    <Heading level={2} size="sm">
                      {notice.title}
                    </Heading>
                    <Text size="sm" tone="muted">
                      {notice.body}
                    </Text>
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
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          transition="fade"
        </Text>
        <Carousel aria-label="Notices that fade" loop transition="fade">
          <CarouselViewport>
            {NOTICES.map((notice) => (
              <CarouselSlide key={notice.title}>
                <Card>
                  <CardBody>
                    <Heading level={2} size="sm">
                      {notice.title}
                    </Heading>
                    <Text size="sm" tone="muted">
                      {notice.body}
                    </Text>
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
    </Stack>
  );
}
