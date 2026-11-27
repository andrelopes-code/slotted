import { Component } from '@angular/core';
import { SlGrid } from '@slotted/angular/grid';
import { SlImage, SlImagePlaceholder } from '@slotted/angular/image';
import { SlSkeleton } from '@slotted/angular/skeleton';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-image-placeholder',
  imports: [SlGrid, SlImage, SlImagePlaceholder, SlSkeleton, SlStack, SlText],
  template: `
    <div slGrid [columns]="2" [gap]="4">
      <div slStack [gap]="2">
        <div
          slImage
          alt="Northwind warehouse in Rotterdam, dock side"
          placeholder="none"
          ratio="landscape"
          status="loading"
          [src]="warehouse"
        ></div>
        <p slText size="sm" tone="muted">none</p>
      </div>

      <div slStack [gap]="2">
        <div
          slImage
          alt="Northwind warehouse in Rotterdam, dock side"
          placeholder="surface"
          ratio="landscape"
          status="loading"
          [src]="warehouse"
        ></div>
        <p slText size="sm" tone="muted">surface</p>
      </div>

      <div slStack [gap]="2">
        <div
          slImage
          alt="Northwind warehouse in Rotterdam, dock side"
          placeholder="blur"
          ratio="landscape"
          status="loading"
          [placeholderSrc]="preview"
          [src]="warehouse"
        ></div>
        <p slText size="sm" tone="muted">blur</p>
      </div>

      <div slStack [gap]="2">
        <div
          slImage
          alt="Northwind warehouse in Rotterdam, dock side"
          ratio="landscape"
          status="loading"
          [src]="warehouse"
        >
          <span slImagePlaceholder slSkeleton shape="block"></span>
        </div>
        <p slText size="sm" tone="muted">surface with a skeleton</p>
      </div>
    </div>
  `,
})
export class ImagePlaceholderExample {
  protected readonly warehouse =
    'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27480%27 height=%27360%27 viewBox=%270 0 480 360%27%3E%3Crect width=%27480%27 height=%27360%27 fill=%27%23bfdbfe%27/%3E%3Ccircle cx=%27410%27 cy=%2762%27 r=%2728%27 fill=%27%23fde68a%27/%3E%3Crect y=%27235%27 width=%27480%27 height=%27125%27 fill=%27%2394a3b8%27/%3E%3Cpolygon points=%2750,120 210,76 370,120%27 fill=%27%23dbeafe%27/%3E%3Crect x=%2760%27 y=%27120%27 width=%27300%27 height=%27130%27 fill=%27%231e3a5f%27/%3E%3Crect x=%2790%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27180%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27270%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27376%27 y=%27186%27 width=%2764%27 height=%2764%27 fill=%27%23f1f5f9%27/%3E%3Crect x=%27440%27 y=%27206%27 width=%2728%27 height=%2744%27 fill=%27%23f59e0b%27/%3E%3Ccircle cx=%27394%27 cy=%27252%27 r=%2710%27 fill=%27%230f172a%27/%3E%3Ccircle cx=%27454%27 cy=%27252%27 r=%2710%27 fill=%27%230f172a%27/%3E%3C/svg%3E';

  protected readonly preview =
    'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2748%27 height=%2736%27 viewBox=%270 0 480 360%27%3E%3Crect width=%27480%27 height=%27360%27 fill=%27%23bfdbfe%27/%3E%3Crect y=%27235%27 width=%27480%27 height=%27125%27 fill=%27%2394a3b8%27/%3E%3Crect x=%2760%27 y=%27120%27 width=%27300%27 height=%27130%27 fill=%27%231e3a5f%27/%3E%3C/svg%3E';
}
