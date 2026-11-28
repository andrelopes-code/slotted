import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import {
  SlMediaViewer,
  type MediaViewerItem,
  type MediaViewerOpenRequest,
  type MediaViewerRotationRequest,
  type MediaViewerValueRequest,
  type MediaViewerZoomRequest,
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
  selector: 'app-media-viewer-requests',
  imports: [SlButton, SlInline, SlMediaViewer, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="2">
        @for (file of files; track file.id) {
          <button slButton size="sm" tone="secondary" variant="outline" (click)="show(file.id)">
            {{ file.name }}
          </button>
        }
      </div>
      <sl-media-viewer
        (openChangeRequest)="recordOpen($event)"
        (valueChangeRequest)="recordValue($event)"
        (zoomChangeRequest)="recordZoom($event)"
        (rotationChangeRequest)="recordRotation($event)"
        [(open)]="open"
        [(value)]="value"
        [items]="files"
      />
      <p slText tone="muted">{{ summary() }}</p>
    </div>
  `,
})
export class MediaViewerRequestsExample {
  protected readonly files = PHOTOS;
  protected readonly open = signal(false);
  protected readonly value = signal<string | undefined>('front');
  private readonly log = signal<string[]>([]);
  protected readonly summary = computed(() =>
    this.log().length === 0 ? 'Open a photograph, zoom, turn and step.' : this.log().join(' · '),
  );

  protected show(id: string) {
    this.value.set(id);
    this.open.set(true);
  }

  protected recordOpen(request: MediaViewerOpenRequest) {
    this.record(`open ${String(request.value)} by ${request.reason}`);
  }

  protected recordValue(request: MediaViewerValueRequest) {
    this.record(`file ${request.value} by ${request.reason}`);
  }

  protected recordZoom(request: MediaViewerZoomRequest) {
    this.record(`level ${String(Math.round(request.value * 100))}% by ${request.reason}`);
  }

  protected recordRotation(request: MediaViewerRotationRequest) {
    this.record(`turn to ${String(request.value)} degrees by ${request.reason}`);
  }

  private record(line: string) {
    this.log.update((lines) => [line, ...lines].slice(0, 4));
  }
}
