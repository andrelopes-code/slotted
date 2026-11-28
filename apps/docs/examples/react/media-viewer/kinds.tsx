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

const FRONT: MediaViewerItem = {
  id: 'front',
  name: 'pallet-front.jpg',
  type: 'image/jpeg',
  src: photo(2400, 1600, '#bfdbfe', '#c2410c'),
  caption: 'Front face of pallet 7: two crushed corners.',
  downloadHref: '#pallet-front.jpg',
};

const PDF_SOURCE = `%PDF-1.4
1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj
2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj
3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj
4 0 obj<</Length 150>>stream
BT /F1 22 Tf 72 760 Td (Carrier damage report SH-20418) Tj 0 -36 Td /F1 12 Tf (Two pallets crushed at the Rotterdam dock.) Tj ET
endstream endobj
5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj
trailer<</Root 1 0 R>>
%%EOF`;

const REPORT: MediaViewerItem = {
  id: 'report',
  name: 'carrier-report.pdf',
  type: 'application/pdf',
  src: `data:application/pdf;base64,${btoa(PDF_SOURCE)}`,
};

const EXPORT = JSON.stringify({
  shipment: 'SH-20418',
  carrier: 'Harbor Freight',
  delivered: '2026-09-13',
  pallets: 12,
  damaged: [7, 9],
  estimate: { parts: 1840.5, labour: 960, currency: 'EUR' },
});

const EXPORT_ITEM: MediaViewerItem = {
  id: 'export',
  name: 'shipment-20418.json',
  type: 'application/json',
  src: `data:application/json,${encodeURIComponent(EXPORT)}`,
};

const SHEET: MediaViewerItem = {
  id: 'estimate',
  name: 'damage-estimate.xlsx',
  type: '',
  src: '#damage-estimate.xlsx',
  downloadHref: '#damage-estimate.xlsx',
};

const FILES = [FRONT, REPORT, EXPORT_ITEM, SHEET];

export default function MediaViewerKindsExample() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('front');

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
