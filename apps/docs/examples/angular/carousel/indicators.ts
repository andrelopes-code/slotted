import { Component } from '@angular/core';
import {
  SlCarousel,
  SlCarouselControls,
  SlCarouselCounter,
  SlCarouselIndicators,
  SlCarouselSlide,
  SlCarouselViewport,
} from '@slotted/angular/carousel';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

const ZONES = [
  'Ambient',
  'Chilled',
  'Frozen',
  'Bulk',
  'Pick face',
  'Returns',
  'Hazmat',
  'Quarantine',
  'Overflow',
  'Mezzanine',
];

const ROWS = [
  { label: 'variant="dots"', name: 'Zones, dots', variant: 'dots', zones: ZONES.slice(0, 5) },
  { label: 'variant="line"', name: 'Zones, line', variant: 'line', zones: ZONES.slice(0, 5) },
  { label: 'variant="dots", ten pages', name: 'All zones, dots', variant: 'dots', zones: ZONES },
] as const;

@Component({
  selector: 'app-carousel-indicators',
  imports: [
    SlCard,
    SlCardBody,
    SlCarousel,
    SlCarouselControls,
    SlCarouselCounter,
    SlCarouselIndicators,
    SlCarouselSlide,
    SlCarouselViewport,
    SlHeading,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="6">
      @for (row of rows; track row.name) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">{{ row.label }}</p>
          <section slCarousel [attr.aria-label]="row.name">
            <div slCarouselViewport>
              @for (zone of row.zones; track zone) {
                <div slCarouselSlide>
                  <div slCard>
                    <div slCardBody>
                      <h2 slHeading size="sm">{{ zone }}</h2>
                    </div>
                  </div>
                </div>
              }
            </div>
            <div slCarouselControls>
              <div slCarouselIndicators [variant]="row.variant"></div>
              <span slCarouselCounter></span>
            </div>
          </section>
        </div>
      }
    </div>
  `,
})
export class CarouselIndicatorsExample {
  protected readonly rows = ROWS;
}
