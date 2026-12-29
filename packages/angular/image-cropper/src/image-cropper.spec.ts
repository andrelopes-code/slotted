import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { provideSlotted } from '@slotted/angular/i18n';
import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  injectImageCropper,
  provideImageCropperDefaults,
  SlImageCropper,
  SlImageCropperControls,
  SlImageCropperFlip,
  SlImageCropperPreview,
  SlImageCropperReset,
  SlImageCropperRotate,
  SlImageCropperStage,
  SlImageCropperStraighten,
} from './public-api';
import type { ImageCrop, ImageCropperValueRequest } from './public-api';

const CROP: ImageCrop = {
  x: 100,
  y: 0,
  width: 400,
  height: 400,
  rotation: 0,
  flipX: false,
  flipY: false,
};

@Component({ selector: 'app-zoom', template: '{{ cropper.zoom() }}' })
class Zoom {
  protected readonly cropper = injectImageCropper();
}

@Component({
  imports: [
    SlImageCropper,
    SlImageCropperControls,
    SlImageCropperFlip,
    SlImageCropperPreview,
    SlImageCropperReset,
    SlImageCropperRotate,
    SlImageCropperStage,
    SlImageCropperStraighten,
    Zoom,
  ],
  template: '',
})
class Host {
  readonly aspectRatio = signal<number | undefined>(1);
  readonly crop = signal<ImageCrop | null>(null);
  readonly disabled = signal(false);
  readonly src = signal<string | Blob>('a.png');
  readonly requests: ImageCropperValueRequest[] = [];
  readonly commits: ImageCrop[] = [];
  readonly failed = vi.fn();
  refuses = false;

  asked(request: ImageCropperValueRequest) {
    this.requests.push(request);
    if (this.refuses) request.cancel();
  }
}

const PLAIN = `
  <div
    slImageCropper
    [aspectRatio]="aspectRatio()"
    [disabled]="disabled()"
    [src]="src()"
    [(value)]="crop"
    (openError)="failed()"
    (valueChangeRequest)="asked($event)"
    (valueCommit)="commits.push($event)"
  ></div>
`;

const EDITOR = `
  <div slImageCropper [aspectRatio]="aspectRatio()" [src]="src()" [(value)]="crop">
    <div slImageCropperStage></div>
    <div slImageCropperStraighten></div>
    <div slImageCropperControls>
      <button slImageCropperRotate></button>
      <button slImageCropperFlip></button>
      <button slImageCropperReset></button>
    </div>
    <div slImageCropperPreview></div>
    <app-zoom />
  </div>
`;

beforeEach(() => {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
});

afterEach(() => {
  document.body.replaceChildren();
});

describe('opening a picture', () => {
  it('asks for the largest crop once, and says why', async () => {
    const fixture = await render(PLAIN);
    const { crop, requests } = fixture.componentInstance;
    expect(root().getAttribute('aria-busy')).toBe('true');
    expect(requests).toHaveLength(0);

    await open(fixture, 1200, 800);

    expect(root().hasAttribute('aria-busy')).toBe(false);
    expect(requests.map(({ reason }) => reason)).toEqual(['programmatic']);
    expect(crop()).toMatchObject({ x: 200, y: 0, width: 800, height: 800 });
  });

  it('keeps a crop saved before, and asks for nothing', async () => {
    const fixture = await render(PLAIN, (host) => host.crop.set(CROP));
    await open(fixture, 1200, 800);

    expect(fixture.componentInstance.requests).toHaveLength(0);
    expect(slider('Crop position').getAttribute('aria-valuetext')).toBe('13% across, 0% down');
  });

  it('gives the next picture a crop of its own', async () => {
    const fixture = await render(PLAIN, (host) => host.crop.set(CROP));
    await open(fixture, 1200, 800);

    fixture.componentInstance.src.set('b.png');
    await fixture.whenStable();
    expect(root().hasAttribute('data-loading')).toBe(true);
    await open(fixture, 1000, 1000);

    expect(fixture.componentInstance.crop()).toMatchObject({ x: 0, y: 0, width: 1000 });
  });

  it('reads a file, and lets go of it', async () => {
    const created = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:one');
    const revoked = vi.spyOn(URL, 'revokeObjectURL').mockReturnValue();
    const fixture = await render(PLAIN, (host) => host.src.set(new Blob(['a'])));

    expect(created).toHaveBeenCalledOnce();
    expect(picture().getAttribute('src')).toBe('blob:one');

    fixture.destroy();

    expect(revoked).toHaveBeenCalledWith('blob:one');
    created.mockRestore();
    revoked.mockRestore();
  });

  it('says that a picture did not open, and offers no control', async () => {
    const fixture = await render(PLAIN);
    picture().dispatchEvent(new Event('error'));
    await fixture.whenStable();

    expect(fixture.componentInstance.failed).toHaveBeenCalledOnce();
    expect(document.querySelector('[role="alert"]')?.textContent).toContain(
      'This picture didn’t open',
    );
    expect(button('Rotate left').disabled).toBe(true);
  });
});

describe('the value', () => {
  it('stays where a refused request leaves it', async () => {
    const fixture = await render(PLAIN, (host) => host.crop.set(CROP));
    await open(fixture, 1200, 800);
    fixture.componentInstance.refuses = true;
    await key(fixture, slider('Crop position'), 'ArrowRight');

    expect(fixture.componentInstance.requests.at(-1)).toMatchObject({
      reason: 'keyboard',
      value: { x: 104 },
    });
    expect(fixture.componentInstance.crop()).toEqual(CROP);
    expect(slider('Crop position').getAttribute('aria-valuenow')).toBe('13');
  });

  it('is brought to a ratio that changes', async () => {
    const fixture = await render(PLAIN);
    await open(fixture, 1200, 800);
    fixture.componentInstance.aspectRatio.set(2);
    await fixture.whenStable();

    expect(fixture.componentInstance.crop()).toMatchObject({
      x: 0,
      y: 100,
      width: 1200,
      height: 600,
    });
  });

  it('commits once for each key', async () => {
    const fixture = await render(PLAIN);
    await open(fixture, 1200, 800);
    await key(fixture, slider('Crop position'), '+');

    expect(fixture.componentInstance.commits).toHaveLength(1);
    expect(fixture.componentInstance.commits[0]).toMatchObject({ width: 640 });
  });
});

describe('the controls', () => {
  it('turn, mirror and give the first crop back', async () => {
    const fixture = await render(EDITOR);
    const { crop } = fixture.componentInstance;
    await open(fixture, 1200, 800);
    expect(button('Reset').getAttribute('aria-disabled')).toBe('true');

    await press(fixture, 'Rotate right');
    await press(fixture, 'Flip horizontally');
    expect(crop()).toMatchObject({ rotation: -90, flipX: true });
    expect(button('Flip horizontally').getAttribute('aria-pressed')).toBe('true');

    await press(fixture, 'Reset');
    expect(crop()).toMatchObject({ rotation: 0, flipX: false, width: 800 });
  });

  it('level the picture by whole degrees from the keyboard, and stop at 45', async () => {
    const fixture = await render(EDITOR);
    const { crop } = fixture.componentInstance;
    await open(fixture, 1200, 800);
    await key(fixture, slider('Straighten'), 'ArrowRight');
    expect(crop()).toMatchObject({ rotation: 1 });

    for (let count = 0; count < 12; count += 1) {
      await key(fixture, slider('Straighten'), 'ArrowRight', { shiftKey: true });
    }
    expect(crop()).toMatchObject({ rotation: 45 });
    expect(slider('Straighten').getAttribute('aria-valuetext')).toBe('45°');
  });

  it('zoom by a whole step from the keyboard, and not by a hundredth', async () => {
    const fixture = await render(PLAIN);
    await open(fixture, 1200, 800);
    await key(fixture, slider('Zoom'), 'ArrowRight');

    expect(fixture.componentInstance.crop()).toMatchObject({ width: 640 });
  });

  it('take no focus before the picture is open', async () => {
    const fixture = await render(PLAIN);
    expect(button('Zoom out').disabled).toBe(true);

    await open(fixture, 1200, 800);

    expect(button('Zoom out').disabled).toBe(false);
    expect(button('Zoom out').getAttribute('aria-disabled')).toBe('true');
  });

  it('stay off without a picture, and off when the application says so', async () => {
    const fixture = await render(`
      <div slImageCropper [aspectRatio]="1" [src]="src()">
        <div slImageCropperStage></div>
        <button slImageCropperRotate [disabled]="false" aria-label="Turn"></button>
        <button slImageCropperFlip disabled></button>
      </div>
    `);
    expect(button('Turn').disabled).toBe(true);

    await open(fixture, 1200, 800);

    expect(button('Turn').disabled).toBe(false);
    expect(button('Flip horizontally').disabled).toBe(true);
  });

  it('let the application refuse a press', async () => {
    const fixture = await render(`
      <div slImageCropper [aspectRatio]="1" [src]="src()" [(value)]="crop">
        <div slImageCropperStage></div>
        <button slImageCropperRotate (click)="$event.preventDefault()"></button>
      </div>
    `);
    await open(fixture, 1200, 800);
    await press(fixture, 'Rotate right');

    expect(fixture.componentInstance.crop()).toMatchObject({ rotation: 0 });
  });

  it('leave a disabled cropper alone', async () => {
    const fixture = await render(PLAIN, (host) => host.disabled.set(true));
    await open(fixture, 1200, 800);
    await key(fixture, slider('Crop position'), 'ArrowRight');

    expect(fixture.componentInstance.commits).toHaveLength(0);
    expect(slider('Crop position').getAttribute('tabindex')).toBe('-1');
  });

  it('of the application read the zoom', async () => {
    const fixture = await render(EDITOR);
    await open(fixture, 1200, 800);
    await key(fixture, slider('Crop position'), '+');

    expect(document.querySelector('app-zoom')?.textContent).toBe('1.25');
  });
});

describe('a free ratio', () => {
  it('has two edges that the arrows move', async () => {
    const fixture = await render(EDITOR, (host) => {
      host.aspectRatio.set(undefined);
      host.crop.set(CROP);
    });
    await open(fixture, 1200, 800);
    await key(fixture, slider('Crop width'), 'ArrowRight', { shiftKey: true });
    await key(fixture, slider('Crop height'), 'ArrowDown');

    expect(fixture.componentInstance.crop()).toMatchObject({ x: 100, width: 440, height: 404 });
    expect(slider('Crop width').getAttribute('aria-valuetext')).toBe('440 pixels');
    expect(root().querySelector('[data-part="size"]')?.textContent).toBe('440 × 404');
  });

  it('has no handle once the ratio is fixed', async () => {
    await render(PLAIN);

    expect(document.querySelector('[data-handle]')).toBeNull();
  });
});

it('takes the defaults of the application', async () => {
  TestBed.configureTestingModule({
    providers: [provideImageCropperDefaults({ grid: 'always', zoomStep: 1 })],
  });
  const fixture = await render(PLAIN);
  await open(fixture, 1200, 800);
  await key(fixture, slider('Crop position'), '+');

  expect(root().querySelector('[data-grid="always"]')).not.toBeNull();
  expect(fixture.componentInstance.crop()).toMatchObject({ width: 400 });
});

it('speaks the language in force, and keeps the name the application wrote', async () => {
  TestBed.configureTestingModule({
    providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })],
  });
  await render('<div slImageCropper aria-label="Avatar" [src]="src()"></div>');

  expect(root().getAttribute('aria-label')).toBe('Avatar');
  // language: pt-BR
  expect(button('Girar para a esquerda')).not.toBeNull();
  // language: en-US
});

async function render(template: string, arrange: (host: Host) => void = () => undefined) {
  TestBed.overrideComponent(Host, { set: { template } });
  const fixture = TestBed.createComponent(Host);
  arrange(fixture.componentInstance);
  document.body.append(fixture.nativeElement);
  await fixture.whenStable();

  return fixture;
}

/** The document has no pictures here: the size is written, and the event is fired. */
async function open(fixture: ComponentFixture<Host>, naturalWidth: number, naturalHeight: number) {
  const image = picture();
  Object.defineProperties(image, {
    naturalWidth: { configurable: true, value: naturalWidth },
    naturalHeight: { configurable: true, value: naturalHeight },
  });
  image.dispatchEvent(new Event('load'));
  await fixture.whenStable();
}

async function key(
  fixture: ComponentFixture<Host>,
  element: HTMLElement,
  name: string,
  init: KeyboardEventInit = {},
) {
  const event = { bubbles: true, cancelable: true, key: name, ...init };
  element.dispatchEvent(new KeyboardEvent('keydown', event));
  await fixture.whenStable();
}

async function press(fixture: ComponentFixture<Host>, name: string) {
  button(name).click();
  await fixture.whenStable();
}

function root() {
  return document.querySelector<HTMLElement>('[data-ui="image-cropper"]')!;
}

function picture() {
  return root().querySelector<HTMLImageElement>('[data-part="stage"] img')!;
}

function slider(name: string) {
  const all = root().querySelectorAll<HTMLElement>('[role="slider"], input[type="range"]');

  return [...all].find((element) => element.getAttribute('aria-label') === name)!;
}

function button(name: string) {
  return [...root().querySelectorAll('button')].find(
    (element) => (element.getAttribute('aria-label') ?? element.textContent.trim()) === name,
  )!;
}
