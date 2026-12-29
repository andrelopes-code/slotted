import { ImageCropper } from '@slotted/react/image-cropper';
import type { CSSProperties } from 'react';

const WORDMARK =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="360" viewBox="0 0 400 120">' +
      '<path d="M20 96V24l52 72V24" fill="none" stroke="#1d4ed8" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<g fill="#0f172a"><rect x="112" y="38" width="250" height="16" rx="8"/><rect x="112" y="68" width="170" height="16" rx="8"/></g></svg>',
  );

export default function ImageCropperContain() {
  return (
    <ImageCropper
      aspectRatio={1}
      fit="contain"
      src={WORDMARK}
      style={{ '--slotted-image-cropper-ground': 'white' } as CSSProperties}
    />
  );
}
