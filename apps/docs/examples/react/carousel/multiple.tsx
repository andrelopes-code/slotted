import {
  Carousel,
  CarouselControls,
  CarouselIndicators,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  CarouselViewport,
} from '@slotted/react/carousel';
import { Badge } from '@slotted/react/badge';
import { Card, CardBody } from '@slotted/react/card';
import { Heading, Text } from '@slotted/react/typography';

const PRODUCTS = [
  { name: 'Pallet wrap', price: '€14.50', stock: 'In stock', tone: 'success' },
  { name: 'Thermal labels', price: '€32.00', stock: 'Low stock', tone: 'warning' },
  { name: 'Cold-chain crate', price: '€96.00', stock: 'Out of stock', tone: 'danger' },
  { name: 'Handheld scanner', price: '€389.00', stock: 'In stock', tone: 'success' },
  { name: 'Safety vest', price: '€9.90', stock: 'Backorder', tone: 'info' },
  { name: 'Pallet jack', price: '€420.00', stock: 'In stock', tone: 'success' },
] as const;

export default function CarouselMultipleExample() {
  return (
    <Carousel aria-label="Warehouse supplies" arrows="outside" slidesPerView={3}>
      <CarouselViewport>
        {PRODUCTS.map((product) => (
          <CarouselSlide key={product.name}>
            <Card>
              <CardBody>
                <Heading level={2} size="sm">
                  {product.name}
                </Heading>
                <Text numeric="tabular" size="sm">
                  {product.price}
                </Text>
                <Badge tone={product.tone}>{product.stock}</Badge>
              </CardBody>
            </Card>
          </CarouselSlide>
        ))}
      </CarouselViewport>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselControls>
        <CarouselIndicators variant="line" />
      </CarouselControls>
    </Carousel>
  );
}
