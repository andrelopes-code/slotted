import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import {
  MediaViewer,
  MediaViewerActions,
  MediaViewerBar,
  MediaViewerClose,
  MediaViewerDownload,
  MediaViewerHeading,
  MediaViewerNext,
  MediaViewerPrevious,
  MediaViewerStage,
  MediaViewerZoom,
  type MediaViewerItem,
} from '@slotted/react/media-viewer';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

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

export default function MediaViewerActionsExample() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('front');
  const [flagged, setFlagged] = useState('No photograph flagged for the claim.');

  function handleFlag() {
    const file = PHOTOS.find((photo) => photo.id === value);
    setFlagged(`${file?.name ?? value} flagged for the claim.`);
  }

  return (
    <Stack gap={2}>
      <Inline gap={2}>
        <Button onClick={() => setOpen(true)} size="sm" tone="secondary" variant="outline">
          Review damage photographs
        </Button>
      </Inline>
      <Text size="sm" tone="muted">
        {flagged}
      </Text>
      <MediaViewer
        items={PHOTOS}
        open={open}
        onOpenChange={setOpen}
        value={value}
        onValueChange={setValue}
      >
        <MediaViewerBar>
          <MediaViewerHeading />
          <MediaViewerActions>
            <Button onClick={handleFlag} size="sm" tone="neutral" variant="ghost">
              Flag for claim
            </Button>
            <MediaViewerDownload />
          </MediaViewerActions>
          <MediaViewerClose />
        </MediaViewerBar>
        <MediaViewerStage />
        <MediaViewerPrevious />
        <MediaViewerNext />
        <MediaViewerZoom />
      </MediaViewer>
    </Stack>
  );
}
