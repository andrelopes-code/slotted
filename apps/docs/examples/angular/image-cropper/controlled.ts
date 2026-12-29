import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlImageCropper,
  SlImageCropperControls,
  SlImageCropperStage,
} from '@slotted/angular/image-cropper';
import type { ImageCrop } from '@slotted/angular/image-cropper';
import { SlInline } from '@slotted/angular/inline';
import { SlText } from '@slotted/angular/typography';

const HARBOR =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 900 600">' +
      '<linearGradient id="s" x2="0" y2="1"><stop stop-color="#27406e"/><stop offset=".6" stop-color="#e58f73"/><stop offset="1" stop-color="#fbd9a0"/></linearGradient>' +
      '<rect width="900" height="600" fill="url(#s)"/><circle cx="620" cy="330" r="46" fill="#fff1cf"/>' +
      '<path d="M0 372l150-92 120 70 130-110 170 120 140-62 190 88v214H0z" fill="#4c4a74"/>' +
      '<path d="M0 420h900v180H0z" fill="#1f4e6b"/><path d="M560 432h120M540 456h160M574 482h92" stroke="#fbd9a0" stroke-width="6" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M0 600V470q170-70 420 130z" fill="#22293f"/><path d="M196 480l14-230h52l14 230z" fill="#fff"/>' +
      '<path d="M203 370h66l3 46h-72zM208 288h56l3 40h-62z" fill="#c8402f"/><path d="M204 214h64v36h-64z" fill="#ffd66b"/><path d="M198 214l38-34 38 34z" fill="#22293f"/>' +
      '</svg>',
  );

const UPRIGHT = { rotation: 0, flipX: false, flipY: false };
const BOAT: ImageCrop = { x: 60, y: 330, width: 840, height: 630, ...UPRIGHT };
const SUN: ImageCrop = { x: 960, y: 450, width: 560, height: 420, ...UPRIGHT };

@Component({
  selector: 'app-image-cropper-controlled',
  imports: [
    SlButton,
    SlImageCropper,
    SlImageCropperControls,
    SlImageCropperStage,
    SlInline,
    SlText,
  ],
  template: `
    <div slImageCropper [aspectRatio]="4 / 3" [src]="harbor" [(value)]="crop">
      <div slImageCropperStage></div>
      <div slImageCropperControls></div>
      <div slInline align="center" [gap]="4">
        <button slButton size="sm" tone="secondary" variant="outline" (click)="crop.set(boat)">
          The boat
        </button>
        <button slButton size="sm" tone="secondary" variant="outline" (click)="crop.set(sun)">
          The sun
        </button>
        <p slText numeric="tabular" size="sm" tone="muted">
          @if (crop(); as at) {
            {{ at.width }} × {{ at.height }} at {{ at.x }}, {{ at.y }}
          }
        </p>
      </div>
    </div>
  `,
})
export class ImageCropperControlled {
  readonly harbor = HARBOR;
  readonly boat = BOAT;
  readonly sun = SUN;
  readonly crop = signal<ImageCrop | null>(null);
}
