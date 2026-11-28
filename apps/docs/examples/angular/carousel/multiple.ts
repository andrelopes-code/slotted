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
import { SlHeading, SlText } from '@slotted/angular/typography';

const PRODUCTS = [
  { name: 'Pallet wrap', price: '€14.50', stock: 'In stock', tone: 'success' },
  { name: 'Thermal labels', price: '€32.00', stock: 'Low stock', tone: 'warning' },
  { name: 'Cold-chain crate', price: '€96.00', stock: 'Out of stock', tone: 'danger' },
  { name: 'Handheld scanner', price: '€389.00', stock: 'In stock', tone: 'success' },
  { name: 'Safety vest', price: '€9.90', stock: 'Backorder', tone: 'info' },
  { name: 'Pallet jack', price: '€420.00', stock: 'In stock', tone: 'success' },
] as const;

@Component({
  selector: 'app-carousel-multiple',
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
    SlText,
  ],
  template: `
    <section slCarousel aria-label="Warehouse supplies" arrows="outside" [slidesPerView]="3">
      <div slCarouselViewport>
        @for (product of products; track product.name) {
          <div slCarouselSlide>
            <div slCard>
              <div slCardBody>
                <h2 slHeading size="sm">{{ product.name }}</h2>
                <p slText numeric="tabular" size="sm">{{ product.price }}</p>
                <span slBadge [tone]="product.tone">{{ product.stock }}</span>
              </div>
            </div>
          </div>
        }
      </div>
      <button slCarouselPrevious></button>
      <button slCarouselNext></button>
      <div slCarouselControls>
        <div slCarouselIndicators variant="line"></div>
      </div>
    </section>
  `,
})
export class CarouselMultipleExample {
  protected readonly products = PRODUCTS;
}
