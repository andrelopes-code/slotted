import { Component } from '@angular/core';
import type { AspectRatioValue } from '@slotted/angular/aspect-ratio';
import { SlGrid } from '@slotted/angular/grid';
import { SlImage } from '@slotted/angular/image';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-image-ratio',
  imports: [SlGrid, SlImage, SlStack, SlText],
  template: `
    <div slGrid [columns]="3" [gap]="4">
      @for (frame of frames; track frame.caption) {
        <div slStack [gap]="2">
          <div
            slImage
            alt="Northwind warehouse in Rotterdam, dock side"
            [ratio]="frame.ratio"
            [src]="warehouse"
          ></div>
          <p slText size="sm" tone="muted">{{ frame.caption }}</p>
        </div>
      }
    </div>
  `,
})
export class ImageRatioExample {
  protected readonly warehouse =
    'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27480%27 height=%27360%27 viewBox=%270 0 480 360%27%3E%3Crect width=%27480%27 height=%27360%27 fill=%27%23bfdbfe%27/%3E%3Ccircle cx=%27410%27 cy=%2762%27 r=%2728%27 fill=%27%23fde68a%27/%3E%3Crect y=%27235%27 width=%27480%27 height=%27125%27 fill=%27%2394a3b8%27/%3E%3Cpolygon points=%2750,120 210,76 370,120%27 fill=%27%23dbeafe%27/%3E%3Crect x=%2760%27 y=%27120%27 width=%27300%27 height=%27130%27 fill=%27%231e3a5f%27/%3E%3Crect x=%2790%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27180%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27270%27 y=%27170%27 width=%2760%27 height=%2780%27 fill=%27%2393c5fd%27/%3E%3Crect x=%27376%27 y=%27186%27 width=%2764%27 height=%2764%27 fill=%27%23f1f5f9%27/%3E%3Crect x=%27440%27 y=%27206%27 width=%2728%27 height=%2744%27 fill=%27%23f59e0b%27/%3E%3Ccircle cx=%27394%27 cy=%27252%27 r=%2710%27 fill=%27%230f172a%27/%3E%3Ccircle cx=%27454%27 cy=%27252%27 r=%2710%27 fill=%27%230f172a%27/%3E%3C/svg%3E';

  protected readonly frames: { caption: string; ratio: AspectRatioValue }[] = [
    { caption: 'square (1:1)', ratio: 'square' },
    { caption: 'landscape (4:3)', ratio: 'landscape' },
    { caption: 'portrait (3:4)', ratio: 'portrait' },
    { caption: 'video (16:9)', ratio: 'video' },
    { caption: 'wide (21:9)', ratio: 'wide' },
    { caption: 'a pair, [2, 1]', ratio: [2, 1] },
  ];
}
