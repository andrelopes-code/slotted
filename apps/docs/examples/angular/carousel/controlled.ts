import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlCarousel,
  SlCarouselAutoplay,
  SlCarouselControls,
  SlCarouselIndicators,
  SlCarouselSlide,
  SlCarouselViewport,
} from '@slotted/angular/carousel';
import type { CarouselPageRequest, CarouselPlayingRequest } from '@slotted/angular/carousel';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlInline } from '@slotted/angular/inline';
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
  selector: 'app-carousel-controlled',
  imports: [
    SlButton,
    SlCard,
    SlCardBody,
    SlCarousel,
    SlCarouselAutoplay,
    SlCarouselControls,
    SlCarouselIndicators,
    SlCarouselSlide,
    SlCarouselViewport,
    SlHeading,
    SlInline,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <section
        slCarousel
        aria-label="Operations notices"
        loop
        [autoplay]="4000"
        [page]="page()"
        [playing]="playing()"
        (pageChangeRequest)="changePage($event)"
        (playingChangeRequest)="changePlaying($event)"
      >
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
        <div slCarouselControls>
          <button slCarouselAutoplay></button>
          <div slCarouselIndicators></div>
        </div>
      </section>
      <div slInline [gap]="2">
        <button slButton type="button" variant="outline" (click)="previous()">
          Previous notice
        </button>
        <button slButton type="button" variant="outline" (click)="next()">Next notice</button>
      </div>
      <p slText size="sm" tone="muted">{{ lastRequest() }}</p>
    </div>
  `,
})
export class CarouselControlledExample {
  protected readonly notices = NOTICES;
  protected readonly page = signal(0);
  protected readonly playing = signal(false);
  protected readonly lastRequest = signal('No request yet.');

  protected changePage(request: CarouselPageRequest) {
    this.page.set(request.value);
    this.lastRequest.set(`Page ${request.value + 1} requested by ${request.reason}.`);
  }

  protected changePlaying(request: CarouselPlayingRequest) {
    this.playing.set(request.value);
    this.lastRequest.set(`Rotation ${request.value ? 'started' : 'stopped'} by ${request.reason}.`);
  }

  protected previous() {
    this.page.set((this.page() + NOTICES.length - 1) % NOTICES.length);
  }

  protected next() {
    this.page.set((this.page() + 1) % NOTICES.length);
  }
}
