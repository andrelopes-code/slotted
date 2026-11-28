import { Component } from '@angular/core';
import {
  SlCarousel,
  SlCarouselControls,
  SlCarouselIndicators,
  SlCarouselNext,
  SlCarouselPrevious,
  SlCarouselSlide,
  SlCarouselViewport,
} from '@slotted/angular/carousel';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlStack } from '@slotted/angular/stack';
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
  selector: 'app-carousel-sizes',
  imports: [
    SlCard,
    SlCardBody,
    SlCarousel,
    SlCarouselControls,
    SlCarouselIndicators,
    SlCarouselNext,
    SlCarouselPrevious,
    SlCarouselSlide,
    SlCarouselViewport,
    SlHeading,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="6">
      @for (size of sizes; track size) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">size="{{ size }}"</p>
          <section slCarousel [attr.aria-label]="'Notices, size ' + size" [size]="size">
            <div slCarouselViewport>
              @for (notice of notices; track notice.title) {
                <div slCarouselSlide>
                  <div slCard>
                    <div slCardBody>
                      <h2 slHeading size="sm">{{ notice.title }}</h2>
                    </div>
                  </div>
                </div>
              }
            </div>
            <div slCarouselControls>
              <button slCarouselPrevious></button>
              <div slCarouselIndicators></div>
              <button slCarouselNext></button>
            </div>
          </section>
        </div>
      }
    </div>
  `,
})
export class CarouselSizesExample {
  protected readonly notices = NOTICES.slice(0, 3);
  protected readonly sizes = ['sm', 'md', 'lg'] as const;
}
