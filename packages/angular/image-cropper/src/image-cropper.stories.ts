import { Component, computed, signal, viewChild } from '@angular/core';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import {
  applicationConfig,
  componentWrapperDecorator,
  moduleMetadata,
} from '@storybook/angular-vite';

import { SlAvatar } from '@slotted/angular/avatar';
import { SlButton } from '@slotted/angular/button';
import {
  SlDialog,
  SlDialogBody,
  SlDialogClose,
  SlDialogFooter,
  SlDialogHeader,
  SlDialogTitle,
} from '@slotted/angular/dialog';
import { SlInline } from '@slotted/angular/inline';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlText } from '@slotted/angular/typography';

import { SlImageCropper } from './image-cropper';
import {
  SlImageCropperFlip,
  SlImageCropperReset,
  SlImageCropperRotate,
} from './image-cropper-actions';
import { injectImageCropper } from './image-cropper-context';
import { SlImageCropperControls } from './image-cropper-controls';
import { provideImageCropperDefaults } from './image-cropper-defaults';
import { SlImageCropperPreview } from './image-cropper-preview';
import { SlImageCropperStage } from './image-cropper-stage';
import { SlImageCropperStraighten } from './image-cropper-straighten';
import { ANGULAR_IMAGE_CROPPER_DOCS, ANGULAR_IMAGE_CROPPER_TOKENS } from './image-cropper.docs';
import type { ImageCrop } from './image-cropper.types';

/** A picture drawn inline at its real size, so the page needs no network. */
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
const WORDMARK =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="360" viewBox="0 0 400 120">' +
      '<path d="M20 96V24l52 72V24" fill="none" stroke="#1d4ed8" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<g fill="#0f172a"><rect x="112" y="38" width="250" height="16" rx="8"/><rect x="112" y="68" width="170" height="16" rx="8"/></g></svg>',
  );
const BROKEN = 'data:image/png;base64,bm90IGEgcGljdHVyZQ==';

const UPRIGHT = { rotation: 0, flipX: false, flipY: false };
const BOAT: ImageCrop = { x: 60, y: 330, width: 840, height: 630, ...UPRIGHT };
const SUN: ImageCrop = { x: 960, y: 450, width: 560, height: 420, ...UPRIGHT };
const SAVED: ImageCrop = { x: 180, y: 240, width: 960, height: 760, ...UPRIGHT };
const RATIOS: Record<string, number> = { cover: 16 / 9, post: 1, story: 9 / 16 };
const BRAND = {
  '--slotted-image-cropper-edge': 'var(--slotted-tone-accent-solid)',
  '--slotted-image-cropper-ground': 'var(--slotted-surface-sunken)',
  '--slotted-image-cropper-radius': '0',
  '--slotted-image-cropper-shade':
    'color-mix(in oklab, var(--slotted-surface-sunken) 80%, transparent)',
  '--slotted-image-cropper-stage-ratio': '16 / 9',
};

const DATA = {
  boat: BOAT,
  brand: BRAND,
  broken: BROKEN,
  /* Storybook copies these over the fields of the component: none takes the name of one. */
  held: null as ImageCrop | null,
  format: 'cover',
  harbor: HARBOR,
  ratios: RATIOS,
  saved: SAVED as ImageCrop | null,
  sun: SUN,
  wordmark: WORDMARK,
};

@Component({
  selector: 'story-avatar',
  imports: [
    SlAvatar,
    SlButton,
    SlImageCropper,
    SlImageCropperControls,
    SlImageCropperStage,
    SlInline,
  ],
  template: `
    <div #cropper="slImageCropper" slImageCropper shape="circle" [src]="harbor">
      <div slImageCropperStage></div>
      <div slImageCropperControls></div>
      <div slInline align="center" justify="end" [gap]="4">
        @if (saved(); as picture) {
          <span slAvatar name="Saved picture" [src]="picture"></span>
        }
        <button slButton (click)="save(cropper)">Save picture</button>
      </div>
    </div>
  `,
})
class AvatarDemo {
  readonly harbor = HARBOR;
  readonly saved = signal<string | null>(null);

  async save(cropper: SlImageCropper) {
    this.saved.set(URL.createObjectURL(await cropper.toBlob({ maxWidth: 256 })));
  }
}

@Component({
  selector: 'story-upload',
  imports: [
    SlAvatar,
    SlButton,
    SlDialog,
    SlDialogBody,
    SlDialogClose,
    SlDialogFooter,
    SlDialogHeader,
    SlDialogTitle,
    SlImageCropper,
    SlInline,
  ],
  template: `
    <div slInline align="center" [gap]="4">
      <span slAvatar name="Northwind Harbor" size="xl" [src]="saved()"></span>
      <button slButton tone="secondary" variant="outline" (click)="open.set(true)">
        Change photo
      </button>

      <div #layer></div>
      <sl-dialog [container]="layer" [(open)]="open">
        <header slDialogHeader>
          <h2 slDialogTitle>Crop photo</h2>
          <button slDialogClose></button>
        </header>
        <div slDialogBody><div slImageCropper shape="circle" [src]="harbor"></div></div>
        <footer slDialogFooter><button slButton (click)="save()">Save photo</button></footer>
      </sl-dialog>
    </div>
  `,
})
class UploadDemo {
  readonly harbor = HARBOR;
  readonly open = signal(false);
  readonly saved = signal<string | undefined>(undefined);
  readonly cropper = viewChild(SlImageCropper);

  async save() {
    const file = await this.cropper()?.toBlob({ maxWidth: 512, type: 'image/jpeg' });
    if (file) this.saved.set(URL.createObjectURL(file));
    this.open.set(false);
  }
}

@Component({
  selector: 'story-zoom-levels',
  imports: [SlSegment, SlSegmentedControl],
  template: `
    <div
      slSegmentedControl
      aria-label="Zoom"
      fullWidth
      [disabled]="cropper.disabled()"
      [value]="level()"
      (valueChange)="cropper.zoomTo(+$event.value!)"
    >
      <label slSegment value="1">1×</label>
      <label slSegment value="2">2×</label>
      <label slSegment value="3">3×</label>
    </div>
  `,
})
class ZoomLevels {
  readonly cropper = injectImageCropper();
  readonly level = computed(() => String(Math.round(this.cropper.zoom())));
}

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_IMAGE_CROPPER_DOCS.imageCropper.scenes, {
    avatar: Avatar,
    ratio: Ratio,
    free: Free,
    straighten: Straighten,
    preview: Preview,
    contain: Contain,
    upload: Upload,
    controlled: Controlled,
    minimum: Minimum,
    'custom-control': CustomControl,
    states: States,
    custom: Custom,
    defaults: Defaults,
  }) as never;

const meta: Meta = {
  title: 'Components/Image Cropper',
  component: SlImageCropper,
  decorators: [
    moduleMetadata({
      imports: [
        AvatarDemo,
        SlButton,
        SlImageCropper,
        SlImageCropperControls,
        SlImageCropperFlip,
        SlImageCropperPreview,
        SlImageCropperReset,
        SlImageCropperRotate,
        SlImageCropperStage,
        SlImageCropperStraighten,
        SlInline,
        SlSegment,
        SlSegmentedControl,
        SlText,
        UploadDemo,
        ZoomLevels,
      ],
    }),
    componentWrapperDecorator(
      (story) => `<div class="slotted-demo-stage" data-layout="block">${story}</div>`,
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Image Cropper',
        description: 'Cuts a picture: it moves, zooms and turns under a frame that stands still.',
        framework: 'Angular',
        ...ANGULAR_IMAGE_CROPPER_DOCS.imageCropper,
        tokens: ANGULAR_IMAGE_CROPPER_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj;

export const Avatar: Story = {
  parameters: scenario('avatar'),
  render: () => draw(`<story-avatar />`),
};

export const Ratio: Story = {
  parameters: scenario('ratio'),
  render: () =>
    draw(`<div slImageCropper [aspectRatio]="ratios[format]" [src]="harbor">
    <div slImageCropperStage></div>
    <div slSegmentedControl aria-label="Format" fullWidth [value]="format" (valueChange)="format = $event.value">
      <label slSegment value="cover">Cover 16:9</label>
      <label slSegment value="post">Post 1:1</label>
      <label slSegment value="story">Story 9:16</label>
    </div>
    <div slImageCropperControls></div>
  </div>`),
};

export const Free: Story = {
  parameters: scenario('free'),
  render: () =>
    draw(
      `<div slImageCropper [minHeight]="200" [minWidth]="200" [src]="harbor" [(value)]="saved"></div>`,
    ),
};

export const Straighten: Story = {
  parameters: scenario('straighten'),
  render: () =>
    draw(`<div slImageCropper [aspectRatio]="4 / 3" [src]="harbor">
    <div slImageCropperStage></div>
    <div slImageCropperStraighten></div>
    <div slImageCropperControls>
      <button slImageCropperRotate direction="counterclockwise"></button>
      <button slImageCropperFlip></button>
      <button slImageCropperFlip axis="vertical"></button>
      <button slImageCropperReset></button>
    </div>
  </div>`),
};

export const Preview: Story = {
  parameters: scenario('preview'),
  render: () =>
    draw(`<div slImageCropper shape="circle" [src]="harbor">
    <div slImageCropperStage></div><div slImageCropperControls></div>
    <div slInline align="center" justify="center" [gap]="4">
      <div slImageCropperPreview></div>
      <div slImageCropperPreview [style.--slotted-image-cropper-preview-size]="'3rem'"></div>
      <div slImageCropperPreview [style.--slotted-image-cropper-preview-size]="'1.5rem'"></div>
    </div>
  </div>`),
};

export const Contain: Story = {
  parameters: scenario('contain'),
  render: () =>
    draw(`<div
    slImageCropper
    fit="contain"
    [aspectRatio]="1"
    [src]="wordmark"
    [style.--slotted-image-cropper-ground]="'white'"
  ></div>`),
};

export const Upload: Story = {
  parameters: scenario('upload'),
  render: () => draw(`<story-upload />`),
};

export const Controlled: Story = {
  parameters: scenario('controlled'),
  render: () =>
    draw(`<div slImageCropper [aspectRatio]="4 / 3" [src]="harbor" [(value)]="held">
    <div slImageCropperStage></div><div slImageCropperControls></div>
    <div slInline align="center" [gap]="4">
      <button slButton size="sm" tone="secondary" variant="outline" (click)="held = boat">
        The boat
      </button>
      <button slButton size="sm" tone="secondary" variant="outline" (click)="held = sun">
        The sun
      </button>
      <p slText numeric="tabular" size="sm" tone="muted">
        @if (held) {
          {{ held.width }} × {{ held.height }}
        }
      </p>
    </div>
  </div>`),
};

export const Minimum: Story = {
  parameters: scenario('minimum'),
  render: () =>
    draw(`<div slImageCropper [aspectRatio]="16 / 9" [minWidth]="1280" [src]="harbor"></div>`),
};

export const CustomControl: Story = {
  parameters: scenario('custom-control'),
  render: () =>
    draw(`<div slImageCropper [aspectRatio]="4 / 3" [maxZoom]="3" [src]="harbor">
    <div slImageCropperStage></div>
    <story-zoom-levels />
  </div>`),
};

export const States: Story = {
  parameters: scenario('states'),
  render: () =>
    draw(`<div class="slotted-demo-stack">
    <div slImageCropper disabled [aspectRatio]="16 / 9" [src]="harbor"></div>
    <div slImageCropper [aspectRatio]="16 / 9" [src]="broken"></div>
  </div>`),
};

export const Custom: Story = {
  parameters: scenario('custom'),
  render: () => draw(`<div slImageCropper [aspectRatio]="1" [src]="harbor" [style]="brand"></div>`),
};

export const Defaults: Story = {
  parameters: scenario('defaults'),
  decorators: [
    applicationConfig({
      providers: [
        provideImageCropperDefaults({
          grid: 'always',
          maxZoom: 2,
          messages: { reset: 'Start over' },
        }),
      ],
    }),
  ],
  render: () => draw(`<div slImageCropper [aspectRatio]="3 / 2" [src]="harbor"></div>`),
};

function draw(template: string) {
  return { props: { ...DATA }, template };
}
