import { useState } from 'react';
import {
  Carousel,
  CarouselAutoplay,
  CarouselControls,
  CarouselIndicators,
  CarouselSlide,
  CarouselViewport,
} from '@slotted/react/carousel';
import type { CarouselPageRequest, CarouselPlayingRequest } from '@slotted/react/carousel';
import { Button } from '@slotted/react/button';
import { Card, CardBody } from '@slotted/react/card';
import { Inline } from '@slotted/react/inline';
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

export default function CarouselControlledExample() {
  const [page, setPage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [lastRequest, setLastRequest] = useState('No request yet.');

  function handlePageChange(next: number, request: CarouselPageRequest) {
    setPage(next);
    setLastRequest(`Page ${next + 1} requested by ${request.reason}.`);
  }

  function handlePlayingChange(next: boolean, request: CarouselPlayingRequest) {
    setPlaying(next);
    setLastRequest(`Rotation ${next ? 'started' : 'stopped'} by ${request.reason}.`);
  }

  function handlePrevious() {
    setPage((page + NOTICES.length - 1) % NOTICES.length);
  }

  function handleNext() {
    setPage((page + 1) % NOTICES.length);
  }

  return (
    <Stack gap={4}>
      <Carousel
        aria-label="Operations notices"
        autoplay={4000}
        loop
        onPageChange={handlePageChange}
        onPlayingChange={handlePlayingChange}
        page={page}
        playing={playing}
      >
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
          <CarouselAutoplay />
          <CarouselIndicators />
        </CarouselControls>
      </Carousel>
      <Inline gap={2}>
        <Button onClick={handlePrevious} variant="outline">
          Previous notice
        </Button>
        <Button onClick={handleNext} variant="outline">
          Next notice
        </Button>
      </Inline>
      <Text size="sm" tone="muted">
        {lastRequest}
      </Text>
    </Stack>
  );
}
