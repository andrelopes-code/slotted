import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlMediaViewer, type MediaViewerItem } from '@slotted/angular/media-viewer';

const photo = (width: number, height: number, sky: string, crate: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${String(width)}" height="${String(height)}">` +
      `<rect width="100%" height="100%" fill="${sky}"/>` +
      `<rect y="${String(height * 0.7)}" width="100%" height="${String(height * 0.3)}" fill="#4b5563"/>` +
      `<rect x="${String(width * 0.3)}" y="${String(height * 0.4)}" width="${String(width * 0.4)}" height="${String(height * 0.3)}" fill="${crate}"/>` +
      '</svg>',
  );

const SCAN: MediaViewerItem = {
  id: 'scan',
  name: 'scan_2026-09-14_delivery-note_consignee-signature_page-1-of-3_final.png',
  type: 'image/png',
  src: photo(1240, 1754, '#f5f5f4', '#d6d3d1'),
  width: 1240,
  height: 1754,
};

const FILES = [SCAN];

@Component({
  selector: 'app-media-viewer-content',
  imports: [SlButton, SlInline, SlMediaViewer],
  template: `
    <div slInline [gap]="2">
      @for (file of files; track file.id) {
        <button slButton size="sm" tone="secondary" variant="outline" (click)="show(file.id)">
          {{ file.name }}
        </button>
      }
    </div>
    <sl-media-viewer [(open)]="open" [(value)]="value" [items]="files" />
  `,
})
export class MediaViewerContentExample {
  protected readonly files = FILES;
  protected readonly open = signal(false);
  protected readonly value = signal<string | undefined>('scan');

  protected show(id: string) {
    this.value.set(id);
    this.open.set(true);
  }
}
