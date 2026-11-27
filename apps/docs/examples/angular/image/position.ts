import { Component } from '@angular/core';
import type { AspectRatioValue } from '@slotted/angular/aspect-ratio';
import { SlGrid } from '@slotted/angular/grid';
import { SlImage } from '@slotted/angular/image';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-image-position',
  imports: [SlGrid, SlImage, SlStack, SlText],
  template: `
    <div slGrid [columns]="3" [gap]="4">
      @for (crop of crops; track crop.position) {
        <div slStack [gap]="2">
          <div
            slImage
            [alt]="crop.alt"
            [position]="crop.position"
            [ratio]="crop.ratio"
            [src]="crop.src"
          ></div>
          <p slText size="sm" tone="muted">{{ crop.position }}</p>
        </div>
      }
    </div>
  `,
})
export class ImagePositionExample {
  private readonly harbor =
    'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27720%27 height=%27240%27 viewBox=%270 0 720 240%27%3E%3Crect width=%27720%27 height=%27240%27 fill=%27%23bfdbfe%27/%3E%3Crect x=%2770%27 y=%2740%27 width=%27100%27 height=%27200%27 fill=%27%23dc2626%27/%3E%3Crect x=%2740%27 y=%2728%27 width=%27160%27 height=%2728%27 fill=%27%237f1d1d%27/%3E%3Ccircle cx=%27360%27 cy=%2790%27 r=%2750%27 fill=%27%23fbbf24%27/%3E%3Crect x=%27240%27 y=%27170%27 width=%27240%27 height=%2770%27 fill=%27%2316a34a%27/%3E%3Crect x=%27480%27 y=%27150%27 width=%27240%27 height=%2790%27 fill=%27%231e3a5f%27/%3E%3Cpolygon points=%27540,150 680,150 650,106 570,106%27 fill=%27%23f8fafc%27/%3E%3C/svg%3E';

  private readonly pallets =
    'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27270%27 height=%27480%27 viewBox=%270 0 270 480%27%3E%3Crect width=%27270%27 height=%27480%27 fill=%27%23bfdbfe%27/%3E%3Ccircle cx=%27135%27 cy=%2770%27 r=%2745%27 fill=%27%23fbbf24%27/%3E%3Cpolygon points=%270,300 100,190 190,300%27 fill=%27%2364748b%27/%3E%3Cpolygon points=%2790,300 200,200 270,300%27 fill=%27%23475569%27/%3E%3Crect y=%27300%27 width=%27270%27 height=%27180%27 fill=%27%2394a3b8%27/%3E%3Crect x=%2740%27 y=%27380%27 width=%2780%27 height=%2760%27 fill=%27%23b45309%27/%3E%3Crect x=%27150%27 y=%27360%27 width=%2780%27 height=%2780%27 fill=%27%23d97706%27/%3E%3C/svg%3E';

  protected readonly crops: {
    alt: string;
    position: string;
    ratio: AspectRatioValue;
    src: string;
  }[] = [
    {
      alt: 'Harbor terminal panorama at Rotterdam',
      position: 'start',
      ratio: 'square',
      src: this.harbor,
    },
    {
      alt: 'Harbor terminal panorama at Rotterdam',
      position: 'center',
      ratio: 'square',
      src: this.harbor,
    },
    {
      alt: 'Harbor terminal panorama at Rotterdam',
      position: 'end',
      ratio: 'square',
      src: this.harbor,
    },
    {
      alt: 'Pallet area at the Rotterdam warehouse',
      position: 'top',
      ratio: 'video',
      src: this.pallets,
    },
    {
      alt: 'Pallet area at the Rotterdam warehouse',
      position: 'bottom',
      ratio: 'video',
      src: this.pallets,
    },
    {
      alt: 'Pallet area at the Rotterdam warehouse',
      position: '50% 35%',
      ratio: 'video',
      src: this.pallets,
    },
  ];
}
