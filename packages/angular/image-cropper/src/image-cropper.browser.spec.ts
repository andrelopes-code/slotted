import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';
import { cdp } from 'vitest/browser';

import {
  SlImageCropper,
  SlImageCropperControls,
  SlImageCropperPreview,
  SlImageCropperStage,
  SlImageCropperStraighten,
} from './public-api';
import type { ImageCrop } from './public-api';

@Component({
  imports: [
    SlImageCropper,
    SlImageCropperControls,
    SlImageCropperPreview,
    SlImageCropperStage,
    SlImageCropperStraighten,
  ],
  template: `
    @if (src(); as picture) {
      <div style="inline-size: 400px; --slotted-duration-long: 320ms">
        <div slImageCropper [aspectRatio]="1" [src]="picture" [(value)]="crop">
          <div slImageCropperStage></div>
          <div slImageCropperStraighten></div>
          <div slImageCropperControls></div>
          <div slImageCropperPreview></div>
        </div>
      </div>
    }
  `,
})
class Host {
  readonly src = signal<Blob | null>(null);
  readonly crop = signal<ImageCrop | null>(null);
  readonly cropper = viewChild(SlImageCropper);
}

/** The twin of `image-cropper.browser.test.tsx` of `@slotted/react`: what the binding itself wires. */
describe('an image cropper', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('opens a file, follows the hand, and saves what the frame holds', async () => {
    const { crop, cropper } = await mount();
    expect(crop()).toMatchObject({ x: 100, width: 600, height: 600 });
    const { left, top, width, height } = part('frame').getBoundingClientRect();
    const before = part('picture').getBoundingClientRect().left;
    const [x, y] = [left + width / 2, top + height / 2];

    await mouse('mousePressed', x, y);
    await mouse('mouseMoved', x + 30, y);
    expect(part('picture').getBoundingClientRect().left - before).toBeCloseTo(30, 0);

    await pause(120);
    await mouse('mouseReleased', x + 30, y);
    await pause(500);

    expect(crop()!.x).toBeCloseTo(100 - (30 / width) * 600, -1);
    const file = await cropper()!.toBlob({ type: 'image/png' });
    /* The seam of the two halves of the picture, as far along the file as along the frame. */
    const seam = part('picture').getBoundingClientRect();
    const shown = (seam.left + seam.width / 2 - left) / width;
    expect(await seamOf(file)).toBeCloseTo(shown, 2);
  });

  it('turns the picture with the ruler, and the preview with it', async () => {
    const { crop } = await mount();
    const ruler = part('ruler').getBoundingClientRect();
    const [x, y] = [ruler.left + ruler.width / 2, ruler.top + ruler.height / 2];
    await mouse('mousePressed', x, y);
    await mouse('mouseMoved', x - 40, y);
    await mouse('mouseReleased', x - 40, y);
    await pause(600);

    const { rotation } = crop()!;
    const turned = getComputedStyle(part('preview')).getPropertyValue(
      '--slotted-image-cropper-rotation',
    );
    expect(rotation).toBeGreaterThan(1);
    expect(parseFloat(turned)).toBeCloseTo(rotation, 1);
  });

  it('says that a file is no picture, and opens the next one', async () => {
    const { cropper, src } = await mount();
    src.set(new Blob(['not a picture'], { type: 'image/png' }));
    await expect.poll(() => document.querySelector('[role="alert"]')).not.toBeNull();
    expect(cropper()!.parts.status()).toBe('error');

    src.set(await halves(300, 300));
    await expect.poll(() => cropper()!.parts.status()).toBe('ready');
    expect(document.querySelector('[role="alert"]')).toBeNull();
  });

  it('gives the frame back after another picture', async () => {
    const { crop, src } = await mount();
    src.set(await halves(300, 900));
    await expect.poll(() => crop()?.width).toBe(300);
    await pause(400);

    const [frame, stage] = [part('frame'), part('stage')].map((of) => of.getBoundingClientRect());
    expect(frame!.width).toBeCloseTo(frame!.height, 0);
    expect(frame!.left + frame!.width / 2).toBeCloseTo(stage!.left + stage!.width / 2, 0);
  });
});

async function mount() {
  const fixture = TestBed.createComponent(Host);
  fixture.autoDetectChanges();
  document.body.append(fixture.nativeElement);
  fixture.componentInstance.src.set(await halves(800, 600));
  await expect.poll(() => fixture.componentInstance.crop()).not.toBeNull();
  await pause(400);

  return fixture.componentInstance;
}

function part(name: string) {
  return document.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
}

/** Red on the left, blue on the right. */
async function halves(width: number, height: number): Promise<Blob> {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  const context = canvas.getContext('2d')!;
  context.fillStyle = 'rgb(255 0 0)';
  context.fillRect(0, 0, width / 2, height);
  context.fillStyle = 'rgb(0 0 255)';
  context.fillRect(width / 2, 0, width / 2, height);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob!), 'image/png'));
}

/** Where red turns to blue across a file, from 0 to 1. */
async function seamOf(file: Blob): Promise<number> {
  const bitmap = await createImageBitmap(file);
  const canvas = Object.assign(document.createElement('canvas'), {
    width: bitmap.width,
    height: 1,
  });
  const context = canvas.getContext('2d')!;
  context.drawImage(bitmap, 0, -Math.floor(bitmap.height / 2));
  const { data } = context.getImageData(0, 0, bitmap.width, 1);
  const first = Array.from({ length: bitmap.width }, (_, x) => data[x * 4 + 2]!).findIndex(
    (blue) => blue > 127,
  );

  return first / bitmap.width;
}

async function mouse(type: 'mousePressed' | 'mouseMoved' | 'mouseReleased', x: number, y: number) {
  const offset = window.frameElement?.getBoundingClientRect();
  const scale = offset === undefined ? 1 : offset.width / window.innerWidth;
  await cdp().send('Input.dispatchMouseEvent', {
    type,
    x: (offset?.left ?? 0) + x * scale,
    y: (offset?.top ?? 0) + y * scale,
    button: 'left',
    buttons: type === 'mouseReleased' ? 0 : 1,
    clickCount: 1,
  });
}

function pause(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}
