import {
  Carousel,
  CarouselIndicator,
  CarouselIndicators,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  CarouselViewport,
} from '@slotted/react/carousel';
import { Image } from '@slotted/react/image';

const SITES = [
  { name: 'Rotterdam dock', src: picture('Rotterdam dock', '#1e3a5f') },
  { name: 'Cold storage', src: picture('Cold storage', '#0f766e') },
  { name: 'Cross-dock', src: picture('Cross-dock', '#7c2d12') },
  { name: 'Returns hall', src: picture('Returns hall', '#4c1d95') },
  { name: 'Outbound lanes', src: picture('Outbound lanes', '#374151') },
];

export default function CarouselThumbnailsExample() {
  return (
    <Carousel aria-label="Northwind site photos">
      <CarouselViewport>
        {SITES.map((site) => (
          <CarouselSlide key={site.name}>
            <Image alt={site.name} ratio="landscape" src={site.src} />
          </CarouselSlide>
        ))}
      </CarouselViewport>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselIndicators aria-label="Site photos" variant="thumbnails">
        {(page) => (
          <CarouselIndicator key={page} page={page}>
            <img alt={SITES[page]?.name ?? ''} src={SITES[page]?.src ?? ''} />
          </CarouselIndicator>
        )}
      </CarouselIndicators>
    </Carousel>
  );
}

function picture(name: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="${color}"/><text x="400" y="270" fill="#ffffff" font-family="sans-serif" font-size="56" text-anchor="middle">${name}</text></svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
