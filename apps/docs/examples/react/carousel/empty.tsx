import {
  Carousel,
  CarouselControls,
  CarouselCounter,
  CarouselIndicators,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from '@slotted/react/carousel';
import {
  ResultState,
  ResultStateContent,
  ResultStateDescription,
  ResultStateTitle,
} from '@slotted/react/result-state';

export default function CarouselEmptyExample() {
  return (
    <Carousel aria-label="Pending shipments">
      <CarouselViewport>
        <ResultState>
          <ResultStateContent>
            <ResultStateTitle>No shipments waiting</ResultStateTitle>
            <ResultStateDescription>
              Shipments appear here once a carrier books a pickup.
            </ResultStateDescription>
          </ResultStateContent>
        </ResultState>
      </CarouselViewport>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselControls>
        <CarouselIndicators />
        <CarouselCounter />
      </CarouselControls>
    </Carousel>
  );
}
