import { Component } from '@angular/core';
import {
  SlCarousel,
  SlCarouselControls,
  SlCarouselCounter,
  SlCarouselIndicators,
  SlCarouselNext,
  SlCarouselPrevious,
  SlCarouselViewport,
} from '@slotted/angular/carousel';
import {
  SlResultState,
  SlResultStateContent,
  SlResultStateDescription,
  SlResultStateTitle,
} from '@slotted/angular/result-state';

@Component({
  selector: 'app-carousel-empty',
  imports: [
    SlCarousel,
    SlCarouselControls,
    SlCarouselCounter,
    SlCarouselIndicators,
    SlCarouselNext,
    SlCarouselPrevious,
    SlCarouselViewport,
    SlResultState,
    SlResultStateContent,
    SlResultStateDescription,
    SlResultStateTitle,
  ],
  template: `
    <section slCarousel aria-label="Pending shipments">
      <div slCarouselViewport>
        <section slResultState>
          <div slResultStateContent>
            <div slResultStateTitle>No shipments waiting</div>
            <p slResultStateDescription>Shipments appear here once a carrier books a pickup.</p>
          </div>
        </section>
      </div>
      <button slCarouselPrevious></button>
      <button slCarouselNext></button>
      <div slCarouselControls>
        <div slCarouselIndicators></div>
        <span slCarouselCounter></span>
      </div>
    </section>
  `,
})
export class CarouselEmptyExample {}
