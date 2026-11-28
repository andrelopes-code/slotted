import { useRef, useState } from 'react';
import {
  Carousel,
  CarouselIndicator,
  CarouselIndicators,
  CarouselSlide,
  CarouselViewport,
} from '@slotted/react/carousel';
import type { CarouselHandle } from '@slotted/react/carousel';
import { Button } from '@slotted/react/button';
import { Image } from '@slotted/react/image';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const FINISHES = [
  { label: 'Graphite', value: 'graphite', src: picture('Graphite', '#374151') },
  { label: 'Cobalt', value: 'cobalt', src: picture('Cobalt', '#1e3a8a') },
  { label: 'Sand', value: 'sand', src: picture('Sand', '#a16207') },
];

export default function CarouselCompositionExample() {
  const gallery = useRef<CarouselHandle>(null);
  const [page, setPage] = useState(0);

  const finish = FINISHES[page]?.value;

  function handleFinishChange(value: string) {
    gallery.current?.scrollToSlide(FINISHES.findIndex((item) => item.value === value));
  }

  return (
    <Stack gap={4}>
      <Carousel
        aria-label="Label printer photos"
        handleRef={gallery}
        onPageChange={(next) => {
          setPage(next);
        }}
      >
        <CarouselViewport>
          {FINISHES.map((item) => (
            <CarouselSlide key={item.value}>
              <Image alt={`Label printer, ${item.label}`} ratio="landscape" src={item.src} />
            </CarouselSlide>
          ))}
        </CarouselViewport>
        <CarouselIndicators aria-label="Photos" variant="thumbnails">
          {(index) => (
            <CarouselIndicator key={index} page={index}>
              <img alt={FINISHES[index]?.label ?? ''} src={FINISHES[index]?.src ?? ''} />
            </CarouselIndicator>
          )}
        </CarouselIndicators>
      </Carousel>
      <Stack gap={1}>
        <Heading level={2} size="md">
          Thermal label printer
        </Heading>
        <Text numeric="tabular">€249.00</Text>
      </Stack>
      <SegmentedControl aria-label="Finish" onValueChange={handleFinishChange} value={finish}>
        {FINISHES.map((item) => (
          <Segment key={item.value} value={item.value}>
            {item.label}
          </Segment>
        ))}
      </SegmentedControl>
      <Button>Add to order</Button>
    </Stack>
  );
}

function picture(name: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="${color}"/><text x="400" y="270" fill="#ffffff" font-family="sans-serif" font-size="56" text-anchor="middle">${name}</text></svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
