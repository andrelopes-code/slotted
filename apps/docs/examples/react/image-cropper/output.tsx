import { Button } from '@slotted/react/button';
import {
  ImageCropper,
  type ImageCropperHandle,
  ImageCropperControls,
  ImageCropperStage,
} from '@slotted/react/image-cropper';
import { Inline } from '@slotted/react/inline';
import { Text } from '@slotted/react/typography';
import { useRef, useState } from 'react';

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

const TYPES = [
  { label: 'JPEG', type: 'image/jpeg' },
  { label: 'PNG', type: 'image/png' },
  { label: 'WebP', type: 'image/webp' },
];

export default function ImageCropperOutput() {
  const cropper = useRef<ImageCropperHandle>(null);
  const [written, setWritten] = useState('No file written yet');

  const write = async (type: string) => {
    const file = await cropper.current?.toBlob({ type, quality: 0.85, maxWidth: 1200 });
    if (file) setWritten(`${file.type}, ${String(Math.round(file.size / 1024))} KB`);
  };

  return (
    <ImageCropper aspectRatio={16 / 9} handle={cropper} src={HARBOR}>
      <ImageCropperStage />
      <ImageCropperControls />
      <Inline align="center" gap={4}>
        {TYPES.map(({ label, type }) => (
          <Button
            key={type}
            onClick={() => void write(type)}
            size="sm"
            tone="secondary"
            variant="outline"
          >
            {label}
          </Button>
        ))}
        <Text numeric="tabular" size="sm" tone="muted">
          {written}
        </Text>
      </Inline>
    </ImageCropper>
  );
}
