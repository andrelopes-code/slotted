import { Component, computed, signal, viewChild } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlCarousel,
  SlCarouselIndicator,
  SlCarouselIndicators,
  SlCarouselIndicatorTemplate,
  SlCarouselSlide,
  SlCarouselViewport,
} from '@slotted/angular/carousel';
import { SlImage } from '@slotted/angular/image';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

const FINISHES = [
  { label: 'Graphite', value: 'graphite', src: picture('Graphite', '#374151') },
  { label: 'Cobalt', value: 'cobalt', src: picture('Cobalt', '#1e3a8a') },
  { label: 'Sand', value: 'sand', src: picture('Sand', '#a16207') },
];

@Component({
  selector: 'app-carousel-composition',
  imports: [
    SlButton,
    SlCarousel,
    SlCarouselIndicator,
    SlCarouselIndicators,
    SlCarouselIndicatorTemplate,
    SlCarouselSlide,
    SlCarouselViewport,
    SlHeading,
    SlImage,
    SlSegment,
    SlSegmentedControl,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <section slCarousel aria-label="Label printer photos" (pageChange)="page.set($event)">
        <div slCarouselViewport>
          @for (item of finishes; track item.value) {
            <div slCarouselSlide>
              <div
                slImage
                ratio="landscape"
                [alt]="'Label printer, ' + item.label"
                [src]="item.src"
              ></div>
            </div>
          }
        </div>
        <div slCarouselIndicators aria-label="Photos" variant="thumbnails">
          <ng-template slCarouselIndicatorTemplate let-index>
            <button slCarouselIndicator [page]="index">
              <img [alt]="finishes[index]?.label ?? ''" [src]="finishes[index]?.src ?? ''" />
            </button>
          </ng-template>
        </div>
      </section>
      <div slStack [gap]="1">
        <h2 slHeading size="md">Thermal label printer</h2>
        <p slText numeric="tabular">€249.00</p>
      </div>
      <div
        slSegmentedControl
        aria-label="Finish"
        [value]="finish()"
        (valueChange)="changeFinish($event)"
      >
        @for (item of finishes; track item.value) {
          <label slSegment [value]="item.value">{{ item.label }}</label>
        }
      </div>
      <button slButton type="button">Add to order</button>
    </div>
  `,
})
export class CarouselCompositionExample {
  protected readonly finishes = FINISHES;
  protected readonly page = signal(0);
  protected readonly finish = computed(() => FINISHES[this.page()]?.value);
  private readonly gallery = viewChild.required(SlCarousel);

  protected changeFinish(request: { value: string | undefined }) {
    this.gallery().scrollToSlide(FINISHES.findIndex((item) => item.value === request.value));
  }
}

function picture(name: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="${color}"/><text x="400" y="270" fill="#ffffff" font-family="sans-serif" font-size="56" text-anchor="middle">${name}</text></svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
