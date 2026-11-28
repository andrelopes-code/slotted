import { Component } from '@angular/core';
import {
  SlCarousel,
  SlCarouselIndicator,
  SlCarouselIndicators,
  SlCarouselIndicatorTemplate,
  SlCarouselNext,
  SlCarouselPrevious,
  SlCarouselSlide,
  SlCarouselViewport,
} from '@slotted/angular/carousel';
import { SlImage } from '@slotted/angular/image';

const SITES = [
  { name: 'Rotterdam dock', src: picture('Rotterdam dock', '#1e3a5f') },
  { name: 'Cold storage', src: picture('Cold storage', '#0f766e') },
  { name: 'Cross-dock', src: picture('Cross-dock', '#7c2d12') },
  { name: 'Returns hall', src: picture('Returns hall', '#4c1d95') },
  { name: 'Outbound lanes', src: picture('Outbound lanes', '#374151') },
];

@Component({
  selector: 'app-carousel-thumbnails',
  imports: [
    SlCarousel,
    SlCarouselIndicator,
    SlCarouselIndicators,
    SlCarouselIndicatorTemplate,
    SlCarouselNext,
    SlCarouselPrevious,
    SlCarouselSlide,
    SlCarouselViewport,
    SlImage,
  ],
  template: `
    <section slCarousel aria-label="Northwind site photos">
      <div slCarouselViewport>
        @for (site of sites; track site.name) {
          <div slCarouselSlide>
            <div slImage ratio="landscape" [alt]="site.name" [src]="site.src"></div>
          </div>
        }
      </div>
      <button slCarouselPrevious></button>
      <button slCarouselNext></button>
      <div slCarouselIndicators aria-label="Site photos" variant="thumbnails">
        <ng-template slCarouselIndicatorTemplate let-page>
          <button slCarouselIndicator [page]="page">
            <img [alt]="sites[page]?.name ?? ''" [src]="sites[page]?.src ?? ''" />
          </button>
        </ng-template>
      </div>
    </section>
  `,
})
export class CarouselThumbnailsExample {
  protected readonly sites = SITES;
}

function picture(name: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="${color}"/><text x="400" y="270" fill="#ffffff" font-family="sans-serif" font-size="56" text-anchor="middle">${name}</text></svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
