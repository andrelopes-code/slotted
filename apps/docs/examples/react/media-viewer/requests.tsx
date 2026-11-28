import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import {
  MediaViewer,
  type MediaViewerItem,
  type MediaViewerOpenRequest,
  type MediaViewerRotationRequest,
  type MediaViewerValueRequest,
  type MediaViewerZoomRequest,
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

export default function MediaViewerRequestsExample() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('front');
  const [log, setLog] = useState<string[]>([]);

  const summary = log.length === 0 ? 'Open a photograph, zoom, turn and step.' : log.join(' · ');

  function record(line: string) {
    setLog((lines) => [line, ...lines].slice(0, 4));
  }

  function handleOpen(id: string) {
    setValue(id);
    setOpen(true);
  }

  function handleOpenChange(next: boolean, request: MediaViewerOpenRequest) {
    setOpen(next);
    record(`open ${String(next)} by ${request.reason}`);
  }

  function handleValueChange(next: string, request: MediaViewerValueRequest) {
    setValue(next);
    record(`file ${next} by ${request.reason}`);
  }

  function handleZoomChange(next: number, request: MediaViewerZoomRequest) {
    record(`level ${String(Math.round(next * 100))}% by ${request.reason}`);
  }

  function handleRotationChange(next: number, request: MediaViewerRotationRequest) {
    record(`turn to ${String(next)} degrees by ${request.reason}`);
  }

  return (
    <Stack gap={4}>
      <Inline gap={2}>
        {PHOTOS.map((file) => (
          <Button
            key={file.id}
            onClick={() => handleOpen(file.id)}
            size="sm"
            tone="secondary"
            variant="outline"
          >
            {file.name}
          </Button>
        ))}
      </Inline>
      <MediaViewer
        items={PHOTOS}
        open={open}
        onOpenChange={handleOpenChange}
        value={value}
        onValueChange={handleValueChange}
        onZoomChange={handleZoomChange}
        onRotationChange={handleRotationChange}
      />
      <Text tone="muted">{summary}</Text>
    </Stack>
  );
}
