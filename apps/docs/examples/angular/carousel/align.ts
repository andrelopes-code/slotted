import { Component } from '@angular/core';
import { SlBadge } from '@slotted/angular/badge';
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

const DOCKS = [
  { name: 'Dock 1', status: 'Loading', tone: 'info' },
  { name: 'Dock 2', status: 'Free', tone: 'success' },
  { name: 'Dock 3', status: 'Maintenance', tone: 'warning' },
  { name: 'Dock 4', status: 'Blocked', tone: 'danger' },
  { name: 'Dock 5', status: 'Free', tone: 'success' },
  { name: 'Dock 6', status: 'Unloading', tone: 'info' },
] as const;

@Component({
  selector: 'app-carousel-align',
  imports: [
    SlBadge,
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
      @for (align of alignments; track align) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">align="{{ align }}"</p>
          <section
            slCarousel
            [align]="align"
            [attr.aria-label]="'Docks, aligned to the ' + align"
            [slidesPerView]="3"
          >
            <div slCarouselViewport>
              @for (dock of docks; track dock.name) {
                <div slCarouselSlide>
                  <div slCard>
                    <div slCardBody>
                      <h2 slHeading size="sm">{{ dock.name }}</h2>
                      <span slBadge [tone]="dock.tone">{{ dock.status }}</span>
                    </div>
                  </div>
                </div>
              }
            </div>
            <button slCarouselPrevious></button>
            <button slCarouselNext></button>
            <div slCarouselControls>
              <div slCarouselIndicators></div>
            </div>
          </section>
        </div>
      }
    </div>
  `,
})
export class CarouselAlignExample {
  protected readonly alignments = ['start', 'center'] as const;
  protected readonly docks = DOCKS;
}
