import { Component } from '@angular/core';
import {
  SlCarousel,
  SlCarouselNext,
  SlCarouselPrevious,
  SlCarouselSlide,
  SlCarouselViewport,
} from '@slotted/angular/carousel';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlHeading, SlText } from '@slotted/angular/typography';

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

@Component({
  selector: 'app-carousel-orientation',
  imports: [
    SlCard,
    SlCardBody,
    SlCarousel,
    SlCarouselNext,
    SlCarouselPrevious,
    SlCarouselSlide,
    SlCarouselViewport,
    SlHeading,
    SlText,
  ],
  template: `
    <section slCarousel aria-label="Operations notices" orientation="vertical" [slidesPerView]="2">
      <div slCarouselViewport>
        @for (notice of notices; track notice.title) {
          <div slCarouselSlide>
            <div slCard>
              <div slCardBody>
                <h2 slHeading size="sm">{{ notice.title }}</h2>
                <p slText size="sm" tone="muted">{{ notice.body }}</p>
              </div>
            </div>
          </div>
        }
      </div>
      <button slCarouselPrevious></button>
      <button slCarouselNext></button>
    </section>
  `,
})
export class CarouselOrientationExample {
  protected readonly notices = NOTICES;
}
