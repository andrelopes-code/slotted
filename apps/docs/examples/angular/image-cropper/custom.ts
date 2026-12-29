import { Component } from '@angular/core';
import { SlImageCropper } from '@slotted/angular/image-cropper';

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

/* The page's own ground, a stage of 16:9 with no corner, and the accent as the edge. */
const STYLE = {
  '--slotted-image-cropper-edge': 'var(--slotted-tone-accent-solid)',
  '--slotted-image-cropper-frame-radius': '1rem',
  '--slotted-image-cropper-ground': 'var(--slotted-surface-sunken)',
  '--slotted-image-cropper-inset': '2rem',
  '--slotted-image-cropper-radius': '0',
  '--slotted-image-cropper-shade':
    'color-mix(in oklab, var(--slotted-surface-sunken) 80%, transparent)',
  '--slotted-image-cropper-stage-ratio': '16 / 9',
};

@Component({
  selector: 'app-image-cropper-custom',
  imports: [SlImageCropper],
  template: `<div slImageCropper [aspectRatio]="1" [src]="harbor" [style]="style"></div>`,
})
export class ImageCropperCustom {
  readonly harbor = HARBOR;
  readonly style = STYLE;
}
