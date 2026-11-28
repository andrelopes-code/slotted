import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { MediaViewer, type MediaViewerItem } from '@slotted/react/media-viewer';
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

const SCAN: MediaViewerItem = {
  id: 'scan',
  name: 'scan_2026-09-14_delivery-note_consignee-signature_page-1-of-3_final.png',
  type: 'image/png',
  src: photo(1240, 1754, '#f5f5f4', '#d6d3d1'),
  width: 1240,
  height: 1754,
};

const FILES = [SCAN];

export default function MediaViewerContentExample() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('scan');

  function handleOpen(id: string) {
    setValue(id);
    setOpen(true);
  }

  return (
    <>
      <Inline gap={2}>
        {FILES.map((file) => (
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
        items={FILES}
        open={open}
        onOpenChange={setOpen}
        value={value}
        onValueChange={setValue}
      />
    </>
  );
}
