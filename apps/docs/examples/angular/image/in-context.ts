import { Component } from '@angular/core';
import { SlCard, SlCardHeader, SlCardMedia } from '@slotted/angular/card';
import { SlGrid } from '@slotted/angular/grid';
import { provideImageDefaults, SlImage } from '@slotted/angular/image';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-image-in-context',
  imports: [SlCard, SlCardHeader, SlCardMedia, SlGrid, SlHeading, SlImage, SlText],
  providers: [provideImageDefaults({ bordered: true, radius: 'md' })],
  template: `
    <div slGrid [columns]="3" [gap]="4" minItemWidth="xs">
      @for (site of sites; track site.name) {
        <div slCard>
          <div slCardMedia>
            <div slImage alt="" ratio="landscape" [position]="site.position" [src]="site.src"></div>
          </div>
          <div slCardHeader>
            <h2 slHeading size="md">{{ site.name }}</h2>
            <p slText size="sm" tone="muted">{{ site.detail }}</p>
          </div>
        </div>
      }
    </div>
  `,
})
export class ImageInContextExample {
  protected readonly sites = [
    {
      detail: '12 dock doors, open 24 hours.',
      name: 'Rotterdam warehouse',
      position: 'center',
      src: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27480%27 height=%27360%27 viewBox=%270 0 480 360%27%3E%3Crect width=%27480%27 height=%27360%27 fill=%27%23bfdbfe%27/%3E%3Ccircle cx=%27410%27 cy=%2762%27 r=%2728%27 fill=%27%23fde68a%27/%3E%3Crect y=%27235%27 width=%27480%27 height=%27125%27 fill=%27%2394a3b8%27/%3E%3Cpolygon points=%2750,120 210,76 370,120%27 fill=%27%23dbeafe%27/%3E%3Crect x=%2760%27 y=%27120%27 width=%27300%27 height=%27130%27 fill=%27%231e3a5f%27/%3E%3Crect x=%2790%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27180%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27270%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27376%27 y=%27186%27 width=%2764%27 height=%2764%27 fill=%27%23f1f5f9%27/%3E%3Crect x=%27440%27 y=%27206%27 width=%2728%27 height=%2744%27 fill=%27%23f59e0b%27/%3E%3Ccircle cx=%27394%27 cy=%27252%27 r=%2710%27 fill=%27%230f172a%27/%3E%3Ccircle cx=%27454%27 cy=%27252%27 r=%2710%27 fill=%27%230f172a%27/%3E%3C/svg%3E',
    },
    {
      detail: 'Container terminal, 2 cranes.',
      name: 'Harbor terminal',
      position: 'start',
      src: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27720%27 height=%27240%27 viewBox=%270 0 720 240%27%3E%3Crect width=%27720%27 height=%27240%27 fill=%27%23bfdbfe%27/%3E%3Crect x=%2770%27 y=%2740%27 width=%27100%27 height=%27200%27 fill=%27%23dc2626%27/%3E%3Crect x=%2740%27 y=%2728%27 width=%27160%27 height=%2728%27 fill=%27%237f1d1d%27/%3E%3Ccircle cx=%27360%27 cy=%2790%27 r=%2750%27 fill=%27%23fbbf24%27/%3E%3Crect x=%27240%27 y=%27170%27 width=%27240%27 height=%2770%27 fill=%27%2316a34a%27/%3E%3Crect x=%27480%27 y=%27150%27 width=%27240%27 height=%2790%27 fill=%27%231e3a5f%27/%3E%3Cpolygon points=%27540,150 680,150 650,106 570,106%27 fill=%27%23f8fafc%27/%3E%3C/svg%3E',
    },
    {
      detail: 'Cold store, 4,800 pallet places.',
      name: 'Pallet area',
      position: 'bottom',
      src: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27270%27 height=%27480%27 viewBox=%270 0 270 480%27%3E%3Crect width=%27270%27 height=%27480%27 fill=%27%23bfdbfe%27/%3E%3Ccircle cx=%27135%27 cy=%2770%27 r=%2745%27 fill=%27%23fbbf24%27/%3E%3Cpolygon points=%270,300 100,190 190,300%27 fill=%27%2364748b%27/%3E%3Cpolygon points=%2790,300 200,200 270,300%27 fill=%27%23475569%27/%3E%3Crect y=%27300%27 width=%27270%27 height=%27180%27 fill=%27%2394a3b8%27/%3E%3Crect x=%2740%27 y=%27380%27 width=%2780%27 height=%2760%27 fill=%27%23b45309%27/%3E%3Crect x=%27150%27 y=%27360%27 width=%2780%27 height=%2780%27 fill=%27%23d97706%27/%3E%3C/svg%3E',
    },
  ];
}
