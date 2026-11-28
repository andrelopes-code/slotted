import {
  Carousel,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  CarouselViewport,
} from '@slotted/react/carousel';
import { Card, CardBody } from '@slotted/react/card';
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

export default function CarouselOrientationExample() {
  return (
    <Carousel aria-label="Operations notices" orientation="vertical" slidesPerView={2}>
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
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
