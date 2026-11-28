import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import {
  SlMediaViewer,
  SlMediaViewerAction,
  type MediaViewerItem,
} from '@slotted/angular/media-viewer';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const photo = (width: number, height: number, sky: string, crate: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${String(width)}" height="${String(height)}">` +
      `<rect width="100%" height="100%" fill="${sky}"/>` +
      `<rect y="${String(height * 0.7)}" width="100%" height="${String(height * 0.3)}" fill="#4b5563"/>` +
      `<rect x="${String(width * 0.3)}" y="${String(height * 0.4)}" width="${String(width * 0.4)}" height="${String(height * 0.3)}" fill="${crate}"/>` +
      '</svg>',
  );

const FRONT: MediaViewerItem = {
  id: 'front',
  name: 'pallet-front.jpg',
  type: 'image/jpeg',
  src: photo(2400, 1600, '#bfdbfe', '#c2410c'),
  caption: 'Front face of pallet 7: two crushed corners.',
  downloadHref: '#pallet-front.jpg',
};

const REAR: MediaViewerItem = {
  id: 'rear',
  name: 'pallet-rear.jpg',
  type: 'image/jpeg',
  src: photo(1200, 1600, '#e0e7ff', '#9a3412'),
  caption: 'Rear face, taken on the dock.',
  downloadHref: '#pallet-rear.jpg',
};

const LABEL: MediaViewerItem = {
  id: 'label',
  name: 'carrier-label.jpg',
  type: 'image/jpeg',
  src: photo(320, 200, '#fde68a', '#78350f'),
  downloadHref: '#carrier-label.jpg',
};

const PHOTOS = [FRONT, REAR, LABEL];

@Component({
  selector: 'app-media-viewer-actions',
  imports: [SlButton, SlInline, SlMediaViewer, SlMediaViewerAction, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <div slInline [gap]="2">
        <button slButton size="sm" tone="secondary" variant="outline" (click)="open.set(true)">
          Review damage photographs
        </button>
      </div>
      <span slText size="sm" tone="muted">{{ flagged() }}</span>
      <sl-media-viewer [(open)]="open" [(value)]="value" [items]="files">
        <button
          slButton
          slMediaViewerAction
          size="sm"
          tone="neutral"
          variant="ghost"
          (click)="flag()"
        >
          Flag for claim
        </button>
      </sl-media-viewer>
    </div>
  `,
})
export class MediaViewerActionsExample {
  protected readonly files = PHOTOS;
  protected readonly open = signal(false);
  protected readonly value = signal<string | undefined>('front');
  protected readonly flagged = signal('No photograph flagged for the claim.');

  protected flag() {
    const file = PHOTOS.find((photo) => photo.id === this.value());
    this.flagged.set(`${file?.name ?? ''} flagged for the claim.`);
  }
}
