import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Carousel, CarouselSlide, CarouselViewport } from './index';

/**
 * A vertical viewport divides its height into one band per slide, and a block
 * does not fill a band the way it fills a column's width: two 68-pixel cards
 * stood at the top of two 152-pixel bands, a hundred pixels apart where the
 * gap is sixteen. What a slide holds fills its band, so the space between two
 * slides is the gap and nothing else.
 */
describe('a vertical carousel', () => {
  it.each([1, 2, 3])('fills each band and leaves only the gap, %i per view', (perView) => {
    const { container } = render(
      <Carousel aria-label="Notices" orientation="vertical" slidesPerView={perView}>
        <CarouselViewport>
          {['Carrier cutoff moved', 'Cycle count', 'Dock 3 maintenance', 'Peak hires'].map(
            (title) => (
              <CarouselSlide key={title}>
                <article data-card="" style={{ border: '1px solid' }}>
                  <h2>{title}</h2>
                  <p>One line of detail.</p>
                </article>
              </CarouselSlide>
            ),
          )}
        </CarouselViewport>
      </Carousel>,
    );
    const viewport = container.querySelector('[data-part="viewport"]')!;
    const gap = parseFloat(getComputedStyle(viewport).rowGap);
    const [first, second] = [...container.querySelectorAll('[data-card]')].map((card) =>
      card.getBoundingClientRect(),
    ) as [DOMRect, DOMRect];
    const band = container.querySelector('[data-part="slide"]')!.getBoundingClientRect();

    expect(first.height).toBeCloseTo(band.height, 0);
    expect(second.top - first.bottom).toBeCloseTo(gap, 0);
  });

  /** A picture keeps its own proportions: filling the band is for a box, not an image. */
  it('leaves a picture its own height', () => {
    const { container } = render(
      <Carousel aria-label="Photos" orientation="vertical" slidesPerView={2}>
        <CarouselViewport>
          <CarouselSlide>
            <img alt="" height={40} src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width={80} />
          </CarouselSlide>
          <CarouselSlide>
            <img alt="" height={40} src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width={80} />
          </CarouselSlide>
        </CarouselViewport>
      </Carousel>,
    );

    expect(container.querySelector('img')!.getBoundingClientRect().height).toBe(40);
  });
});
