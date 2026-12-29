import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';

import { Avatar as Face } from '../avatar';
import { Button } from '../button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../dialog';
import { Inline } from '../inline';
import { Segment, SegmentedControl } from '../segmented-control';
import { Text } from '../typography';
import { ImageCropper } from './image-cropper';
import { useImageCropper } from './image-cropper-context';
import {
  ImageCropperControls,
  ImageCropperFlip,
  ImageCropperReset,
  ImageCropperRotate,
} from './image-cropper-controls';
import { ImageCropperDefaultsProvider } from './image-cropper-defaults';
import { ImageCropperPreview } from './image-cropper-preview';
import { ImageCropperStage } from './image-cropper-stage';
import { ImageCropperStraighten } from './image-cropper-straighten';
import { REACT_IMAGE_CROPPER_DOCS, REACT_IMAGE_CROPPER_TOKENS } from './image-cropper.docs';
import type { ImageCrop, ImageCropperHandle } from './image-cropper.types';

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
} as CSSProperties;
const PAPER = { '--slotted-image-cropper-ground': 'white' } as CSSProperties;
const SMALL = { '--slotted-image-cropper-preview-size': '3rem' } as CSSProperties;
const TINY = { '--slotted-image-cropper-preview-size': '1.5rem' } as CSSProperties;

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_IMAGE_CROPPER_DOCS.imageCropper.scenes, {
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

const meta = {
  title: 'Components/Image Cropper',
  component: ImageCropper,
  args: { src: HARBOR },
  decorators: [
    (Story) => (
      <div className="slotted-demo-stage" data-layout="block">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Image Cropper',
        description: 'Cuts a picture: it moves, zooms and turns under a frame that stands still.',
        framework: 'React',
        ...REACT_IMAGE_CROPPER_DOCS.imageCropper,
        tokens: REACT_IMAGE_CROPPER_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof ImageCropper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Avatar: Story = { parameters: scenario('avatar'), render: () => <AvatarDemo /> };

export const Ratio: Story = { parameters: scenario('ratio'), render: () => <RatioDemo /> };

export const Free: Story = {
  parameters: scenario('free'),
  render: () => <ImageCropper defaultValue={SAVED} minHeight={200} minWidth={200} src={HARBOR} />,
};

export const Straighten: Story = {
  parameters: scenario('straighten'),
  render: () => (
    <ImageCropper aspectRatio={4 / 3} src={HARBOR}>
      <ImageCropperStage />
      <ImageCropperStraighten />
      <ImageCropperControls>
        <ImageCropperRotate direction="counterclockwise" />
        <ImageCropperFlip />
        <ImageCropperFlip axis="vertical" />
        <ImageCropperReset />
      </ImageCropperControls>
    </ImageCropper>
  ),
};

export const Preview: Story = {
  parameters: scenario('preview'),
  render: () => (
    <ImageCropper shape="circle" src={HARBOR}>
      <ImageCropperStage />
      <ImageCropperControls />
      <Inline align="center" gap={4} justify="center">
        <ImageCropperPreview />
        <ImageCropperPreview style={SMALL} />
        <ImageCropperPreview style={TINY} />
      </Inline>
    </ImageCropper>
  ),
};

export const Contain: Story = {
  parameters: scenario('contain'),
  render: () => <ImageCropper aspectRatio={1} fit="contain" src={WORDMARK} style={PAPER} />,
};

export const Upload: Story = { parameters: scenario('upload'), render: () => <UploadDemo /> };

export const Controlled: Story = {
  parameters: scenario('controlled'),
  render: () => <ControlledDemo />,
};

export const Minimum: Story = {
  parameters: scenario('minimum'),
  render: () => <ImageCropper aspectRatio={16 / 9} minWidth={1280} src={HARBOR} />,
};

export const CustomControl: Story = {
  parameters: scenario('custom-control'),
  render: () => (
    <ImageCropper aspectRatio={4 / 3} maxZoom={3} src={HARBOR}>
      <ImageCropperStage />
      <ZoomLevels />
    </ImageCropper>
  ),
};

export const States: Story = {
  parameters: scenario('states'),
  render: () => (
    <div className="slotted-demo-stack">
      <ImageCropper aspectRatio={16 / 9} disabled src={HARBOR} />
      <ImageCropper aspectRatio={16 / 9} src={BROKEN} />
    </div>
  ),
};

export const Custom: Story = {
  parameters: scenario('custom'),
  render: () => <ImageCropper aspectRatio={1} src={HARBOR} style={BRAND} />,
};

export const Defaults: Story = {
  parameters: scenario('defaults'),
  render: () => (
    <ImageCropperDefaultsProvider grid="always" maxZoom={2} messages={{ reset: 'Start over' }}>
      <ImageCropper aspectRatio={3 / 2} src={HARBOR} />
    </ImageCropperDefaultsProvider>
  ),
};

function AvatarDemo() {
  const cropper = useRef<ImageCropperHandle>(null);
  const [saved, setSaved] = useState<string>();

  const save = async () => {
    const file = await cropper.current?.toBlob({ maxWidth: 256 });
    if (file) setSaved(URL.createObjectURL(file));
  };

  return (
    <ImageCropper handle={cropper} shape="circle" src={HARBOR}>
      <ImageCropperStage />
      <ImageCropperControls />
      <Inline align="center" gap={4} justify="end">
        {saved && <Face name="Saved picture" src={saved} />}
        <Button onClick={() => void save()}>Save picture</Button>
      </Inline>
    </ImageCropper>
  );
}

function RatioDemo() {
  const [format, setFormat] = useState('cover');

  return (
    <ImageCropper aspectRatio={RATIOS[format]} src={HARBOR}>
      <ImageCropperStage />
      <SegmentedControl aria-label="Format" fullWidth onValueChange={setFormat} value={format}>
        <Segment value="cover">Cover 16:9</Segment>
        <Segment value="post">Post 1:1</Segment>
        <Segment value="story">Story 9:16</Segment>
      </SegmentedControl>
      <ImageCropperControls />
    </ImageCropper>
  );
}

function UploadDemo() {
  const cropper = useRef<ImageCropperHandle>(null);
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState<string>();

  const save = async () => {
    const file = await cropper.current?.toBlob({ maxWidth: 512, type: 'image/jpeg' });
    if (file) setSaved(URL.createObjectURL(file));
    setOpen(false);
  };

  return (
    <Inline align="center" gap={4}>
      <Face name="Northwind Harbor" size="xl" src={saved} />
      <Button onClick={() => setOpen(true)} tone="secondary" variant="outline">
        Change photo
      </Button>

      <div ref={setContainer} />
      <Dialog container={container} onOpenChange={setOpen} open={open}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crop photo</DialogTitle>
            <DialogClose />
          </DialogHeader>
          <DialogBody>
            <ImageCropper handle={cropper} shape="circle" src={HARBOR} />
          </DialogBody>
          <DialogFooter>
            <Button onClick={() => void save()}>Save photo</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Inline>
  );
}

function ControlledDemo() {
  const [crop, setCrop] = useState<ImageCrop | null>(null);

  return (
    <ImageCropper aspectRatio={4 / 3} onValueChange={setCrop} src={HARBOR} value={crop}>
      <ImageCropperStage />
      <ImageCropperControls />
      <Inline align="center" gap={4}>
        <Button onClick={() => setCrop(BOAT)} size="sm" tone="secondary" variant="outline">
          The boat
        </Button>
        <Button onClick={() => setCrop(SUN)} size="sm" tone="secondary" variant="outline">
          The sun
        </Button>
        <Text numeric="tabular" size="sm" tone="muted">
          {crop && `${String(crop.width)} × ${String(crop.height)}`}
        </Text>
      </Inline>
    </ImageCropper>
  );
}

function ZoomLevels() {
  const { disabled, zoom, zoomTo } = useImageCropper();

  return (
    <SegmentedControl
      aria-label="Zoom"
      disabled={disabled}
      fullWidth
      onValueChange={(level) => zoomTo(Number(level))}
      value={String(Math.round(zoom))}
    >
      <Segment value="1">1×</Segment>
      <Segment value="2">2×</Segment>
      <Segment value="3">3×</Segment>
    </SegmentedControl>
  );
}
